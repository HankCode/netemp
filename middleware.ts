import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  matcher: [
    // Match the root path
    "/",
    // Match all paths that start with the supported locales, including /seo
    "/(sv|en|no)/:path*",
    // Match /seo without locale prefix (will be redirected to localed version)
    "/seo",
  ],
};
