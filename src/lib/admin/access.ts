import "server-only";

import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { cache } from "react";

const localHost = /^(localhost|127\.0\.0\.1|\[::1\])(?::\d+)?$/i;

// All admin routes call this server boundary before rendering or reading data.
// A future authenticated workspace must supply a different, verified identity.
export const requireLocalWorkspace = cache(async () => {
  if (process.env.NODE_ENV !== "development") notFound();
  if (!localHost.test((await headers()).get("host") ?? "")) notFound();

  return {
    clubName: "Rotaract SAIT",
    accountLabel: "Local workspace",
  };
});
