import { spawnSync } from "node:child_process";

if (process.platform !== "darwin") {
  console.error("The OS-level offline test requires macOS sandbox-exec. Use npm run test:local for portable HTTP checks; it does not block external networking.");
  process.exit(1);
}
const profile = '(version 1) (allow default) (deny network-outbound) (allow network-outbound (remote ip "localhost:*"))';
const result = spawnSync("/usr/bin/sandbox-exec", ["-p", profile, process.execPath, "scripts/test-local.mjs"], {
  env: { ...process.env, EXPECT_EXTERNAL_NETWORK_BLOCKED: "1" },
  stdio: "inherit",
});
if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);
