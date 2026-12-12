import { execFileSync } from "node:child_process";
import { domains } from "../../sites/domains.ts";

for (const [id, domain] of Object.entries(domains)) {
  const env = { ...process.env, SITE_ID: id, RCDS_DEMO: "false" };
  execFileSync(
    "pnpm",
    ["--filter", "@rcds/website", "build", "--outDir", "../../dist/" + domain],
    { env, stdio: "inherit" },
  );
  execFileSync(
    process.execPath,
    ["--test", "apps/website/test/network.test.mjs"],
    {
      env: { ...env, NETWORK_BUILD: "true" },
      stdio: "inherit",
    },
  );
}
