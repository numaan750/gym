import { headers } from "next/headers";

export async function getRequestSiteUrl() {
  const requestHeaders = await headers();
  const host = (
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    ""
  )
    .split(",")[0]
    .trim();

  if (!host) {
    throw new Error("Could not determine the request host for site URLs.");
  }

  const parsedHost = new URL(`http://${host}`);
  if (parsedHost.username || parsedHost.password || parsedHost.pathname !== "/") {
    throw new Error("The request host is invalid for site URLs.");
  }

  const forwardedProtocol = requestHeaders
    .get("x-forwarded-proto")
    ?.split(",")[0]
    .trim()
    .toLowerCase();
  const isLocalHost = ["localhost", "127.0.0.1", "::1"].includes(
    parsedHost.hostname.toLowerCase(),
  );
  const protocol = forwardedProtocol || (isLocalHost ? "http" : "https");

  if (protocol !== "http" && protocol !== "https") {
    throw new Error("The request protocol is invalid for site URLs.");
  }

  return new URL(`${protocol}://${parsedHost.host}`);
}
