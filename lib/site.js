// همه‌ی مشخصات سایت از فایل .env.local خوانده می‌شود.
const env = process.env;

export const site = {
  url: (env.SITE_URL || "http://localhost:3000").replace(/\/+$/, ""),
  name: env.SITE_NAME || "My Blog",
  description: env.SITE_DESCRIPTION || "",
  author: env.SITE_AUTHOR || env.SITE_NAME || "",
  lang: env.SITE_LANG || "en",
  locale: env.SITE_LOCALE || "en_US",
  dir: env.SITE_DIR || "ltr",
  homeTitle: env.HOME_TITLE || env.SITE_NAME || "Home",
  navHome: env.NAV_HOME_LABEL || "Home",
  navBlog: env.NAV_BLOG_LABEL || "Blog",
  blogTitle: env.BLOG_TITLE || "Blog",
  footerText: env.FOOTER_TEXT || "© {year} {name}",
};

export function footerText() {
  return site.footerText
    .replace(/\{year\}/g, String(new Date().getFullYear()))
    .replace(/\{name\}/g, site.name);
}

export function formatDate(dateString) {
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return dateString;
  try {
    return d.toLocaleDateString(site.locale.replace("_", "-"), {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateString;
  }
}
