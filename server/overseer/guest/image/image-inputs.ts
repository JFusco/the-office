/**
 * The external objects the guest images are built from (#803), each as fetched into private staging and
 * authenticated under coordinator decision 2. This module only records them; it fetches nothing.
 *
 * Each input names its role, official URL, immutable revision or release, architecture, exact length,
 * SHA-256, how it was authenticated and the trust it rests on. Every Alpine package is bound by its
 * control checksum to a signed index, signed by the pinned key, and carries the signed data hash.
 * Sigstore's TUF metadata (coordinator decision 3) starts from root 13, which cosign 3.0.6 embeds and
 * GitHub's `root-signing` holds byte for byte. cosign's TUF client verifies the rest in the builder.
 */

export const IMAGE_INPUTS_AGREEMENT = 'Coordinator decision 2 for #803, 2026-11-29 04:42 ET: retrieval of the enumerated public inputs';

export type InputVerification =
    | 'two-channel-agreement'   // byte-identical copies from two independent channels
    | 'apk-index-signature'     // RSA signature by the pinned Alpine key (apk-index.ts)
    | 'apk-package'             // index binding, package signature and data hash (apk-package.ts)
    | 'release-pin'             // the publisher's recorded SHA-256, matched on fetch
    | 'openpgp-key'             // the primary fingerprint, computed from the key packet
    | 'manifest-entry'          // the signed manifest's checksum and size for this build
    | 'openpgp-signature'       // checked in the builder with gpgv against the pinned key
    | 'tuf';                    // checked in the builder by cosign's TUF client from the bootstrap root

export interface ImageInput {
    readonly role: string;
    readonly url: string;
    readonly revision: string;
    readonly arch: string;
    readonly length: number;
    readonly sha256: string;
    readonly verification: InputVerification;
    readonly trust: string;
}

export interface AlpinePackageInput extends ImageInput {
    readonly repo: 'main' | 'community';
    readonly name: string;
    readonly version: string;
    readonly checksum: string;
    readonly datahash: string;
    readonly pkginfoArch: 'aarch64' | 'noarch';
}

/** Alpine's aarch64 signing key, from two independent channels at one aports commit, matching both APKBUILD pins. */
export const ALPINE_KEY = Object.freeze({
    name: 'alpine-devel@lists.alpinelinux.org-616ae350.rsa.pub',
    sha512: '51a5ec21283fe218809b2325202e1f8c9b2551705db48254b9d48a04f4ed0075de51e9886c4704647ffb309fd32d9850d14013848a53038039e85011251fe1cc',
    aportsCommit: '6f18639cd39afdd7ccae743b99e1c1dd4a10f604',
    mirror: 'https://raw.githubusercontent.com/alpinelinux/aports/6f18639cd39afdd7ccae743b99e1c1dd4a10f604/main/alpine-keys/alpine-devel@lists.alpinelinux.org-616ae350.rsa.pub',
    input: Object.freeze<ImageInput>({ role: 'alpine-key', url: 'https://gitlab.alpinelinux.org/alpine/aports/-/raw/6f18639cd39afdd7ccae743b99e1c1dd4a10f604/main/alpine-keys/alpine-devel@lists.alpinelinux.org-616ae350.rsa.pub', revision: 'aports@6f18639cd39afdd7ccae743b99e1c1dd4a10f604', arch: 'aarch64', length: 800, sha256: 'd11f6b21c61b4274e182eb888883a8ba8acdbf820dcc7a6d82a7d9fc2fd2836d', verification: 'two-channel-agreement', trust: 'aports main/alpine-keys/APKBUILD sha512sums, GitLab and GitHub' }),
});

export const ALPINE_INDEXES: readonly ImageInput[] = Object.freeze([
    { role: 'alpine-index-main', url: 'https://dl-cdn.alpinelinux.org/alpine/v3.24/main/aarch64/APKINDEX.tar.gz', revision: 'v3.24.4-226-g8169b9d86f8', arch: 'aarch64', length: 529890, sha256: 'd81585b2abe10bd3607c1789adc04f0e23048301150ed5b178052556103827eb', verification: 'apk-index-signature', trust: 'alpine-key' },
    { role: 'alpine-index-community', url: 'https://dl-cdn.alpinelinux.org/alpine/v3.24/community/aarch64/APKINDEX.tar.gz', revision: 'v3.24.4-232-g6f18639cd39', arch: 'aarch64', length: 2506729, sha256: '0e6506d92e4cbaff200d02996c55beec8bd679482bfc9dd652e649fe592c32f2', verification: 'apk-index-signature', trust: 'alpine-key' },
]);

const INDEX_REVISION = { main: 'v3.24.4-226-g8169b9d86f8', community: 'v3.24.4-232-g6f18639cd39' } as const;
const apk = (repo: 'main' | 'community', name: string, version: string, length: number, sha256: string, checksum: string, datahash: string, pkginfoArch: 'aarch64' | 'noarch' = 'aarch64'): AlpinePackageInput => ({
    role: `apk:${name}`, url: `https://dl-cdn.alpinelinux.org/alpine/v3.24/${repo}/aarch64/${name}-${version}.apk`, revision: INDEX_REVISION[repo], arch: 'aarch64',
    length, sha256, verification: 'apk-package', trust: `alpine-index-${repo}`, repo, name, version, checksum, datahash, pkginfoArch,
});

/** The candidates and their signed dependency closure. `linux-virt`'s virtual initramfs-generator is not taken: the image builds its own initramfs. */
export const ALPINE_PACKAGES: readonly AlpinePackageInput[] = Object.freeze([
    apk('main', 'apk-tools-static', '3.0.9-r0', 2544276, '1f4c822fd14e8eb51ba27e17d5a1649aef33c91611c77eddeb318e8f2cb57fb1', 'Q11iVxEk5iav2w8DvV6K2pAeAvOhY=', 'afc76acff5bcdac281a4ff511b8af4cfbdd00c26ec9f51a73f152f2c98dbfc13'),
    apk('main', 'busybox-static', '1.37.0-r31', 661032, '965777e06b94bf11981d5f4ecdfcd577879f4b0dda544294d1dd3f72b217bc75', 'Q1Tw55OH7uVepCQzVjzimOyFnr5VY=', 'ddd1ade89e569e3dabbb9764994da931aa2cb9e812f06e9a307bf9c775d24257'),
    apk('community', 'cosign', '3.0.6-r3', 27361894, '3df58107c1c3a85ed696d3e7458aadd73ef9d6fba4701074945b357d9fc0a21f', 'Q1Ov8VFG8oELGHiqYrQ+vrRNfvjsY=', 'dc8e72e779696a89909ba2cf22692772b0a962570e26cbe56f602ac55ddbac8c'),
    apk('main', 'e2fsprogs', '1.47.4-r0', 184461, '52fd401e79ce6b0ff7648733ba4de3135083cd0132543534e72106e7ea767a00', 'Q1xFnL6G5Mg5/8lajRfFAmmKgALEg=', 'bcdde0313f991b135861b2cb3d58bda6bf928eeafbacf0468c571443949f9543'),
    apk('main', 'e2fsprogs-libs', '1.47.4-r0', 216701, '52124971ae397d599aadd79263fcd68fc9e271922ccf8185b124f35fe24c60c8', 'Q13aRbORYNvPbK6EdK9/4WZ7H53T4=', 'f64e4b7376b9653123f9a108a9e7ee67b50740d8775a1a45d74d750f763e190d'),
    apk('main', 'gpgv', '2.4.9-r1', 222792, '3116c3a5844bf6f1f63fa127988032a56984c77f8c56182e5353faab16987551', 'Q1LhCyTCrJPB7spbqd9dbOWFPtFCI=', 'c9b8b92594688509dc281c881a2aef614b7cd991c6fc7f7a17f2ff04bbb6dbf9'),
    apk('main', 'libassuan', '3.0.2-r0', 34782, 'cdb29e97ead73ea599d5e771d02ecef1ac3314775ed9a0d73f24020e25c0a403', 'Q14gN4xYt3K1cK5sLi0bIFG3HgAPQ=', '14b183a53742d8c1ea951e186aed384230d9ba356d28382d12327f33ca0b9050'),
    apk('main', 'libblkid', '2.42.3-r1', 97097, '9d0f24976c575c53c12526b6e078edf34c980c153bc8e5f1c1053cbece5b8cfa', 'Q1v0pQIphzK5s0T7f5OR4sJDLwgzI=', '053be0436a12d24fd0bcddbe5c401de32ff00c6bd125a8a54b5537dd2d43ac83'),
    apk('main', 'libbz2', '1.0.8-r6', 34259, '28cb76bb6d11d2a55c3061b5fcb2ab84996412a248b2c9fe52bb710d0a2a84e7', 'Q1ZK5fja6KZjk14isO1bkD0fdooe4=', '028cbafe4c8cf5468d50ca65f6aa0dadc0d3c52940908db0715d0ad84a840b45'),
    apk('main', 'libcap-ng', '0.8.5-r2', 12793, '64b7159d772cec5bdb3e3d091d4b4c8e33e7b8dee0b5873ac89e25e3899de3ca', 'Q1ss6dJ3KBOugSnK1U+vyedsAw2iM=', '4f03ac22f8c6cff9e8bdd1ac5a7b2b08c9a18e8b77c657217ff12cc6bdec4114'),
    apk('main', 'libcom_err', '1.47.4-r0', 6577, 'a75b5955ff57046e33fc2842cfe466dc77d8e68305d5c86c6646b38a069490a2', 'Q1SFJf5C4Zg5AwT77WolxGkRLj06M=', 'ea474ae9b855bd6a4a2d52f295dd457cf50c3b02b32fe982b49b52b41f05729a'),
    apk('main', 'libcrypto3', '3.5.9-r1', 2286955, '58ea027d8bd64fffac7d2106a9034341d6735387298a5e01b551429c73a13c71', 'Q1j5FX8zPYDUksvHpLIk6b6ymqKZM=', '53bc25c4dc1cd1690fbb12372161c7165ded83ea735934d7837e3f9caeeaca70'),
    apk('main', 'libeconf', '0.8.3-r0', 27259, 'cf0899d49ded0a6891e3cdf1b37887f2ecd77293afe1d8f3cb8937763c83f183', 'Q1Eaq8MdffqVIRD9EtBavIZ5eJqSI=', 'cde6bcf845f7aa3fac46dd02c3cebc96f871342549cdfca15962224de22cc216'),
    apk('main', 'libexpat', '2.11.0-r0', 65810, 'cf19455af9c5c9dcd3915294d299f743553855519431bba38577b8c4a23c4373', 'Q120RoTMlugaugM6Mq0N/cxoXcJi0=', '5b4afffbee35e2f0ae0dd12e63188872b06362017759912fe30aba70d9e41672'),
    apk('main', 'libffi', '3.8.2-r0', 19086, '231d78957b26072bee17deab6cfc26c6ad3336ab52435f479ad63a2af1e6d1d4', 'Q1SZg2Pl7XMjidBhvsI4JJQucEb/g=', '3738ca6a8a9edaae946ee9f051a1c6e379d8e41f457abcb98bc320394b7f43b5'),
    apk('main', 'libgcc', '15.2.0-r5', 66323, '369aaa6e9d099a737bad6dd3e6c2fe7bb1547ca26d22b94ee0411228f709b403', 'Q1JLUL+2dMZ+EpWBoaIsHD7VI7bUg=', '777216a47945f3392ba2a4666dac5250f19a54bb6bcf42bd379f98b31d563cdb'),
    apk('main', 'libgcrypt', '1.12.2-r0', 509426, 'ba0fc2b29691a0faefb0a10aa4ab6d3f490acc2cd7ac69b984e6cb5599cb8d96', 'Q1XpKFf8ypn7g1T7BIuc92cQBRc0w=', '8ca98108cf24d9b115a97dac7e562875f84bb7d0813195ebf5a9994b6a2347b2'),
    apk('main', 'libgpg-error', '1.61-r0', 79262, '73a31c0615677702ae183724d3c322eb3c75f687d3d5dc77bc28e06cae28745d', 'Q1S0tqJ11eN71JCrh7KDgXoy8q+v0=', 'd8ba895c6bfb94dc2f5d47bad753d95d210a725578960f8e106f6d990cef33c6'),
    apk('main', 'libncursesw', '6.6_p20260516-r0', 161906, '51a7aa4b3ec40b144d0801c0544e0a9f62e2a41d04b6067bb5e95786040741c6', 'Q1wNl5+kek1M3VEWlcXl8M4+jPHqI=', '9debb83383150edb3ffcdcc69b09f33543691642aebf1de274dab9a6777125a0'),
    apk('main', 'libpanelw', '6.6_p20260516-r0', 5903, 'a6912c654c821db4f8a801321709205bd482b0e515b862f2d02045e21b73d97d', 'Q16C1TT7gQUT+eauK8JD6rRnJIsIQ=', '64f1a9988476feb708c1dbed4d947ae06865b3b4a373d394e4d67479250f702b'),
    apk('main', 'libssl3', '3.5.9-r1', 373267, '4aff30f84e7ac922b026f8b2dd574d91bb3bb01d22767a8a9a0a10c5ef64a44b', 'Q1KNkgX8ENzbEIhoMADjj6YaImHMI=', '4a15fa47f053bafa612c2a25d145100cb6e4305a03e1ac18a8938030b6aa84c7'),
    apk('main', 'libstdc++', '15.2.0-r5', 908984, '2302e766d4e4926038ec166ecb85837ee884576115236ddb565e3a5fca4a11d7', 'Q16WWaNCGe8kVn4lkwb/3DGo6OyqY=', 'd488e5fcd29baa9471a45c10677f9295a1f9e6195321929b0f81f4c1d3f029b5'),
    apk('main', 'libuuid', '2.42.3-r1', 15385, '9ce20c7ffe2ccaa7c321893c10564abbca13c3f2edb82f60a35f1f68e004f86c', 'Q1LKMmQqcKc24+HxRtpDpV4z9SEMY=', 'ba8b3949ccfa6cd6d260e1a4ee7ead3718efb37b18c87251ce9cd59f70c626a0'),
    apk('main', 'linux-virt', '6.18.65-r0', 41812652, '21bc1217671a2b450f3f8703fe76c8ffacc2cc7f93423cbe232f20cf1a0cbe6a', 'Q1L4dELH3RP/RIUhD1G6Ut+7Mt/64=', 'e0d960c7f436230026a7db658210465f6d432c20fa2102faaa5a259775dfef9d'),
    apk('main', 'lz4-libs', '1.10.0-r1', 82505, 'af6cbe553adda941e04ac40cf0123455b714d65392472389113e7d6dcebbd8d8', 'Q1RioRKt15XaaI2RhIih1C8TkbOTU=', 'b8574333c7c0646ce866cef5e69e8c59f00c660f131cf98a3061600d592e62d3'),
    apk('main', 'lzo', '2.10-r5', 90160, 'a4d2dc5c6174527784244aff061c330f5c66f28d45fa8588c8076d83f0d2822c', 'Q1CLFt/Sy+JvpxSWnUk11NWib5ugM=', '93f614bc831ef706082342d3fc2a5ee1d311777e7a24f20eff4fa7f6db88b4cf'),
    apk('main', 'mpdecimal', '4.0.1-r0', 81031, '358959600f99f58deee30ca9089c7f6f0f1bd73cc0021e321a7dbf6f735935c6', 'Q1EBAm/IsRrsQaPnHsNnlng2lDdl4=', '57d7f90646265f8c303eb66d646e2a2539e88e0af02c13aa0bc183f53f108922'),
    apk('main', 'musl', '1.2.6-r3', 417730, '2e17864102278d9049c3a56f1bceed9e8cf287065617e579325123443daed8a5', 'Q1LxWdAiUjx6a3hymmYymFy3cU++Y=', 'a923bd7f48b2a5d9aa9a3c51158bf967c36403dce1045e8eab148da096fa4981'),
    apk('main', 'ncurses-terminfo-base', '6.6_p20260516-r0', 22150, 'e0c546b9461bdce206a90bc720cb69aa4628b5a5b8d908c3e5084e00f28f6a9d', 'Q1/MzFElM7Tf9vRK02sG+bQ+iEjR8=', 'dc14910f3883943bfdd621c801e4d479cf3c3b4df443644e353ef001345df8ed', 'noarch'),
    apk('main', 'npth', '1.8-r0', 7151, '5c86144c3d17bff10fa9ff68f9fb3de1c591cd37fd73d02bd9f041e62b394f7b', 'Q1BKQ4iH93R3mTf+FRFBB30AEeFQY=', 'd4eb1665197061a7ab1472787ca50ee61dd5e4f00755a7ed2d5b8539a5841133'),
    apk('main', 'pcsc-lite-libs', '2.4.0-r4', 24513, 'c83dc3ba5a15ae9e3bfe3f50d6322ffab7949863376f5d88ae6773a6884ec8df', 'Q1+ZIKo8nuyYSjsTvletbcbPyNBbU=', '96e739fa8e24a7d148a25c4d2f47bf9ef6ceddccb21b0c38342419ff128bcd7a'),
    apk('main', 'python3', '3.14.10-r2', 8398950, '5b3b31cb75a51d0b4956d128f3d737be654740590c0262c4fbd6aae2dfb2afb4', 'Q1Gi2Qs88xfTrH2nWdG/TNCNQZ1d0=', '4d9874f3b1a7666a6e070f23584afb49c0797d53dca78b8f47418b4837eff14c'),
    apk('main', 'readline', '8.3.3-r1', 129706, '9f0ae0923c02b0d6aba62e9173542b65396ba3f0efefcbf087ea32f1120e7b34', 'Q1GPvWxvOSv5J0EQfi4YdIeWwjGK8=', '663956f861094610beb718e1d542ee6a89c7f25c0b982082cf381ae749418a42'),
    apk('main', 'setpriv', '2.42.3-r1', 15892, '88eade8ba518d55fb6c841b15f5432081ca43115ec67edc49da27518b853569d', 'Q1cCU8K+Ycv/flFfDlnsFgkLmT1WE=', 'a16e6e9172dbfec4c02f0b4053bd5a4c8d0dab8aa512ab34231608c730ac4a21'),
    apk('main', 'sqlite-libs', '3.53.4-r0', 852532, 'b39d8d73c1208838a436f2d481ba605b52a095f8d6ff781556eafc81cd1a13e9', 'Q1OWsp/zpMxhhT4AEyP8P+zIs8g+U=', 'e874c16ee622ff57d84e0ee301d9a09fe62c717b684eeacc1098a76eb07bfbca'),
    apk('main', 'squashfs-tools', '4.7.5-r0', 226116, 'fb61e744bf42856921097528718b30ca939dc29242e9ef7960efa3a62ba7351d', 'Q1lkRP1StwxrFS5UEKcaM4rHUZdWo=', '451aa732cef77f74509acbc2f1056d6f89c75b15eaa8926b6e179b1b54b92fdc'),
    apk('main', 'xz-libs', '5.8.4-r0', 119423, '9be375832e747afe14f98e400e8b55d8f6fde25e41663090c81600628daab093', 'Q1Fees+uhwysD9zTWYVVONXWbxQCA=', 'ae010740b702b9862c5f8321be4d26ce360589b772b9648d46616a6bb3c53af2'),
    apk('main', 'zlib', '1.4-r0', 55056, 'd3e30d012a3445222b0b4a28f1d4d97ce67387f8b48561921111696da174f0de', 'Q1cAnIFG+QhV4gjN8LYPNd8Iv+wcM=', 'c8fcf264919fc2e855ce21131558c2250a88f53dbc362976089b3dd327551ced'),
    apk('main', 'zstd-libs', '1.6.0-r1', 337611, '923a9b5fffbc8272ce65b67fa7f768a9e3ea55c395b36030dc11635f29645eae', 'Q1Mb4zp8ZWv+WRCXnJh9eLwoRO4hQ=', 'a1042a9a18c9cb24ab4df7c327310b32e779f1bd822a0719c8586dc63f50a173'),
]);

/** Claude Code 2.1.328 for Alpine: the signed manifest, its signature, the release key and the selected build. */
export const CLAUDE_INPUTS: readonly ImageInput[] = Object.freeze([
    { role: 'claude-key', url: 'https://downloads.claude.ai/keys/claude-code.asc', revision: '2.1.328', arch: 'any', length: 1688, sha256: 'bd70a5e4a268002704024ceba7f8446024114e94f3f0bdd11c23a9e592be81c6', verification: 'openpgp-key', trust: 'primary fingerprint 31DDDE24DDFAB679F42D7BD2BAA929FF1A7ECACE' },
    { role: 'claude-manifest', url: 'https://downloads.claude.ai/claude-code-releases/2.1.328/manifest.json', revision: '2.1.328', arch: 'any', length: 2101, sha256: 'b94760a7ad96de4998334fd15149d6d9df5fa964c94b6990edf402f8a7562ca8', verification: 'openpgp-signature', trust: 'claude-key' },
    { role: 'claude-manifest-signature', url: 'https://downloads.claude.ai/claude-code-releases/2.1.328/manifest.json.sig', revision: '2.1.328', arch: 'any', length: 833, sha256: 'fa1a071bfe582b1ac8775c9fe19365873d58b038124b75259048f8fa691cc82c', verification: 'openpgp-signature', trust: 'claude-key' },
    { role: 'claude-binary', url: 'https://downloads.claude.ai/claude-code-releases/2.1.328/linux-arm64-musl/claude', revision: '2.1.328', arch: 'linux-arm64-musl', length: 356938696, sha256: 'b393a5a8d69ec68e78ef54ca908f282f89236a2364b529898b666755677b0dcf', verification: 'manifest-entry', trust: 'claude-manifest' },
]);

/** Codex and its sandbox helper for musl, with their legacy Sigstore bundles. SIGSTORE_INPUTS records the trust material for both bundles. */
export const CODEX_INPUTS: readonly ImageInput[] = Object.freeze([
    { role: 'codex-archive', url: 'https://github.com/openai/codex/releases/download/rust-v0.167.0-alpha.4.1/codex-aarch64-unknown-linux-musl.tar.gz', revision: 'rust-v0.167.0-alpha.4.1', arch: 'aarch64-unknown-linux-musl', length: 115635779, sha256: '0c942fad08d16fbaa066127688155d5f53e9a56abb405e45d6c297434880fb0e', verification: 'release-pin', trust: 'GitHub release asset digest' },
    { role: 'codex-bundle', url: 'https://github.com/openai/codex/releases/download/rust-v0.167.0-alpha.4.1/codex-aarch64-unknown-linux-musl.sigstore', revision: 'rust-v0.167.0-alpha.4.1', arch: 'aarch64-unknown-linux-musl', length: 8705, sha256: 'f329883fef3a9687fe04fd205f972c66096c04d7bd87d49578e9e496f81d52a6', verification: 'release-pin', trust: 'GitHub release asset digest' },
    { role: 'bwrap-archive', url: 'https://github.com/openai/codex/releases/download/rust-v0.167.0-alpha.4.1/bwrap-aarch64-unknown-linux-musl.tar.gz', revision: 'rust-v0.167.0-alpha.4.1', arch: 'aarch64-unknown-linux-musl', length: 254884, sha256: '32f534425d4ee89f3f344a094a1725aea9ebeb71df12da20e4635a3c7984d201', verification: 'release-pin', trust: 'GitHub release asset digest' },
    { role: 'bwrap-bundle', url: 'https://github.com/openai/codex/releases/download/rust-v0.167.0-alpha.4.1/bwrap-aarch64-unknown-linux-musl.sigstore', revision: 'rust-v0.167.0-alpha.4.1', arch: 'aarch64-unknown-linux-musl', length: 8705, sha256: '0992dff4d7da2a8973630661c3fd97041082f9fd5e4ea6a5c49ff724740304b8', verification: 'release-pin', trust: 'GitHub release asset digest' },
]);

/** The single executable each Codex archive holds, measured on the host; the builder extracts and checks it again. */
export const CODEX_EXECUTABLES = Object.freeze({
    codex: Object.freeze({ archive: 'codex-archive', bundle: 'codex-bundle', member: 'codex-aarch64-unknown-linux-musl', length: 282_071_560, sha256: '14954aec1b15dac2de6780610914a20fda3e3ddf386684e88499f21ed908627e' }),
    bwrap: Object.freeze({ archive: 'bwrap-archive', bundle: 'bwrap-bundle', member: 'bwrap-aarch64-unknown-linux-musl', length: 529_168, sha256: 'c547cbdc762a70ed216789ffaa4c6c0e7d2beabe32245a498f8e365a9fc8dab4' }),
});

const CDN = 'https://tuf-repo-cdn.sigstore.dev';
const TUF_REVISION = 'tuf-repo-cdn timestamp v847';
const tuf = (role: string, path: string, length: number, sha256: string, verification: InputVerification = 'tuf', trust = 'sigstore-root-13'): ImageInput =>
    ({ role, url: `${CDN}/${path}`, revision: TUF_REVISION, arch: 'any', length, sha256, verification, trust });

/**
 * Sigstore's TUF repository as the builder's cosign client reads it, from a loopback-only mirror in the
 * guest. The bootstrap is root 13, which the verified cosign 3.0.6 binary embeds and
 * `sigstore/root-signing@7c3ca5d92ba91c779439e2220c393ad95a5ab70b` holds byte for byte.
 */
export const SIGSTORE_INPUTS: readonly ImageInput[] = Object.freeze([
    tuf('sigstore-root-13', '13.root.json', 5730, '39277f1fbd482f84d924b6cb77748f62ab0f031b3b5b9b29e681dae056c32250', 'two-channel-agreement', 'cosign 3.0.6 embedded root and sigstore/root-signing@7c3ca5d9'),
    tuf('sigstore-root-14', '14.root.json', 5490, 'c8c41ec13f06ccabf5b48541ee2550098b4c7b5349e1d180390c29a7d5c2642c'),
    tuf('sigstore-root-15', '15.root.json', 5630, '73747011d0857ada15479a16c4cae0f3ed03aac698b523b97e1de314ac9d9ca8'),
    tuf('sigstore-root-16', '16.root.json', 5630, '27aea7e372aa7864065174f0661784fcf8b0e28b1dbfebeada31a0f1fb19167f'),
    tuf('sigstore-timestamp', 'timestamp.json', 449, '53d8759d15c2812355b6e4ce148c631bcc8e056f79312ba9af51b34e7b657e01'),
    tuf('sigstore-snapshot', '166.snapshot.json', 1760, '6d61405faa993ba3d07556b79d1e319627cdc06ff879a7b5700967dc25d1d224'),
    tuf('sigstore-targets', '14.targets.json', 4942, '6a697f7f8908c8ab26c11786ecb490b54acec97fa8c802e399f065f8a0cc1acd'),
    tuf('sigstore-trusted-root', 'targets/6494e21ea73fa7ee769f85f57d5a3e6a08725eae1e38c755fc3517c9e6bc0b66.trusted_root.json', 6787, '6494e21ea73fa7ee769f85f57d5a3e6a08725eae1e38c755fc3517c9e6bc0b66'),
]);

/** What the Codex bundles must name, from the release's signing workflow. */
export const CODEX_SIGNER = Object.freeze({
    identity: 'https://github.com/openai/codex/.github/workflows/rust-release.yml@refs/tags/rust-v0.167.0-alpha.4.1',
    issuer: 'https://token.actions.githubusercontent.com',
});

export const IMAGE_INPUTS: readonly ImageInput[] = Object.freeze([ALPINE_KEY.input, ...ALPINE_INDEXES, ...ALPINE_PACKAGES, ...CLAUDE_INPUTS, ...CODEX_INPUTS, ...SIGSTORE_INPUTS]);

const HOSTS = ['dl-cdn.alpinelinux.org', 'gitlab.alpinelinux.org', 'raw.githubusercontent.com', 'downloads.claude.ai', 'github.com', 'tuf-repo-cdn.sigstore.dev'];

/** Refuses an inputs list with a repeated role or URL, a non-HTTPS or unlisted host, or a malformed length or digest. */
export function checkImageInputs(inputs: readonly ImageInput[]): void {
    const roles = new Set<string>(), urls = new Set<string>();
    for (const input of inputs) {
        const at = `image input ${input.role}`;
        if (roles.has(input.role)) throw new Error(`${at} is listed twice`);
        roles.add(input.role);
        let url: URL;
        try { url = new URL(input.url); } catch { throw new Error(`${at} has no valid URL`); }
        if (url.protocol !== 'https:' || !HOSTS.includes(url.hostname) || url.search || url.hash) throw new Error(`${at} is not an HTTPS URL on an approved host`);
        if (urls.has(input.url)) throw new Error(`${at} repeats another input's URL`);
        urls.add(input.url);
        if (!Number.isSafeInteger(input.length) || input.length <= 0) throw new Error(`${at} has no positive length`);
        if (!/^[0-9a-f]{64}$/.test(input.sha256)) throw new Error(`${at} has no SHA-256`);
        if (!input.revision || !input.arch || !input.trust) throw new Error(`${at} lacks its revision, architecture or trust`);
    }
}
