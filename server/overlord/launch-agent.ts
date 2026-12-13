import { isAbsolute, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { interval } from './observe';

export const label = 'com.jfusco.office.overlord';
const escape = (text: string) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export interface AgentPaths { node: string; loader: string; entry: string; data: string; gh: string; port: number }

/** Bind one fixed executable and a standalone, versioned installation. No shell, credential or desktop dependency. */
export function launchAgent({ node, loader, entry, data, gh, port }: AgentPaths, drive = false): string {
    if (![node, loader, entry, data, gh].every(path => isAbsolute(path) && !/[\x00-\x1f]/.test(path)) ||
        !Number.isInteger(port) || port < 1 || port > 65535) throw Error('Expected absolute tools, data root and Office port');
    const args = [node, '--import', pathToFileURL(loader).href, entry, drive ? 'drive' : 'check', data, gh, String(port)];
    const privateRoot = join(data, 'overlord', 'runtime');
    return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>Label</key><string>${label}</string>
<key>ProgramArguments</key><array>${args.map(arg => '<string>' + escape(arg) + '</string>').join('')}</array>
<key>EnvironmentVariables</key><dict>
<key>OFFICE_DATA_ROOT</key><string>${escape(privateRoot)}</string>
<key>GH_PROMPT_DISABLED</key><string>1</string>
</dict>
<key>RunAtLoad</key><true/>
<key>StartInterval</key><integer>${interval}</integer>
<key>ProcessType</key><string>Background</string>
</dict></plist>\n`;
}
