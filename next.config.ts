import type { NextConfig } from "next";
import { randomBytes } from "node:crypto";

const nextConfig: NextConfig = {
  // The share-image route reads its Poppins files from disk; make sure they ship with the function.
  outputFileTracingIncludes: { "/api/og": ["./src/app/api/og/fonts/**"] },
  env: {
    // Signs Hosamane's approval tokens when APPROVAL_SECRET isn't set: one random value per build, inlined
    // only where it's read (src/lib/hosamane/approval.ts, server code), so all instances of a deploy agree.
    HOSAMANE_BUILD_SECRET: randomBytes(32).toString("hex"),
  },
  // The old résumé (with the PM title) was shared under this name; send those links to the current one.
  async redirects() {
    // Both spellings: some mail clients and LinkedIn percent-encode the parentheses.
    return ["/VivekanandChoudhari\\(UIUX-PM\\).pdf", "/VivekanandChoudhari%28UIUX-PM%29.pdf"].map((source) => ({
      source,
      destination: "/Vivekanand_Choudhari-ProductDesigner.pdf",
      permanent: true,
    }));
  },
};

export default nextConfig;
