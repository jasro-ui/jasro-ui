import { networkInterfaces } from "node:os";

import { CliError, log } from "../log.ts";
import { drawQr, qrCode } from "../preview/qr.ts";
import { findStories, startServer, storyUrl } from "../preview/server.ts";

/** The address of this computer in the home or office network. */
function localAddress(): string | undefined {
  // Networks of virtual machines have addresses too, but a phone cannot reach them.
  const isVirtual = (name: string) => /vethernet|virtual|vmware|vbox|docker|wsl|br-|veth|utun|tun|tap|zt/i.test(name);
  const all = Object.entries(networkInterfaces()).flatMap(([name, items]) =>
    (items ?? []).filter((item) => item.family === "IPv4" && !item.internal && !item.address.startsWith("169.254.")).map(({ address }) => ({ name, address })),
  );
  const rank = ({ name, address }: (typeof all)[number]) => (isVirtual(name) ? 10 : 0) + (address.startsWith("192.168.") ? 0 : 1);
  return all.sort((a, b) => rank(a) - rank(b))[0]?.address;
}

/** Shows a component, or without a name the whole application, on a phone in the same network. */
export async function preview({ cwd, names }: { cwd: string; names: string[] }): Promise<void> {
  const [name] = names;
  const stories = name ? await findStories(cwd) : [];
  if (name && !stories.some((story) => story.name === name)) {
    throw new CliError(`"${name}" is not in this project. Add it: npx jasro-ui add ${name}`);
  }
  const { port } = await startServer(cwd, stories, true);
  const page = name ? storyUrl(name) : "/";
  const address = localAddress();

  log.info(`\n  On this computer: http://localhost:${port}${page}`);
  if (!address) {
    log.info("  This computer is not in a network, so a phone cannot open the page.");
    return;
  }
  const url = `http://${address}:${port}${page}`;
  const code = qrCode(url);
  log.info(`  On a phone:       ${url}\n`);
  if (code) log.info(drawQr(code));
  log.info("\n  Point the camera of the phone at the code. Both must be in the same Wi-Fi.");
  log.info("  Changes in the code appear at once. To stop: Ctrl+C");
  if (process.platform === "win32") log.info("  If the page does not open, allow Node.js in the window of Windows Firewall.");
}
