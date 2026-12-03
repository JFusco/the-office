# Read the extended ACL of each named inode using macOS libSystem. The caller
# supplies canonical paths and expected identities. No application or gem code
# is loaded. Any unsupported operation or inconsistent result fails the batch.
$LOAD_PATH.select! { |p| p.start_with?('/System/Library/Frameworks/Ruby.framework/') }
require 'fiddle/import'

module Darwin
  extend Fiddle::Importer
  dlload '/usr/lib/libSystem.B.dylib'
  extern 'long fpathconf(int, int)'
  extern 'void* filesec_init()'
  extern 'void filesec_free(void*)'
  extern 'int fstatx_np(int, void*, void*)'
  extern 'int filesec_query_property(void*, int, void*)'
  extern 'int filesec_get_property(void*, int, void*)'
  extern 'long acl_size(void*)'
  extern 'long acl_copy_ext_native(void*, void*, long)'
  extern 'int acl_free(void*)'
end

def acl_record(path, dev, ino)
  File.open(path, File::RDONLY | File::NOFOLLOW | File::NONBLOCK) do |file|
    identity = file.stat
    raise unless identity.dev == Integer(dev) && identity.ino == Integer(ino)
    # _PC_EXTENDED_SECURITY_NP and _PC_AUTH_OPAQUE_NP (Darwin sys/unistd.h).
    raise unless Darwin.fpathconf(file.fileno, 13) == 1 && Darwin.fpathconf(file.fileno, 14) == 0
    security = Darwin.filesec_init()
    raise if security.null?
    begin
      # fstatx_np fills both the ordinary stat and a separately queryable filesec.
      raise unless Darwin.fstatx_np(file.fileno, "\0" * 1024, security) == 0
      present = [-1].pack('i')
      raise unless Darwin.filesec_query_property(security, 5, present) == 0 # FILESEC_ACL
      return 'absent' if present.unpack1('i') == 0
      pointer = [0].pack('J')
      raise unless Darwin.filesec_get_property(security, 5, pointer) == 0
      acl = pointer.unpack1('J')
      raise if acl <= 1
      begin
        size = Darwin.acl_size(acl)
        raise unless size.between?(44, 44 + 128 * 24)
        bytes = "\0" * size
        raise unless Darwin.acl_copy_ext_native(bytes, acl, size) == size
        return bytes.unpack1('H*')
      ensure
        Darwin.acl_free(acl)
      end
    ensure
      Darwin.filesec_free(security)
    end
  end
end

raise unless ARGV.length.between?(3, 3 * 64) && ARGV.length % 3 == 0
ARGV.each_slice(3) { |path, dev, ino| puts acl_record(path, dev, ino) }
