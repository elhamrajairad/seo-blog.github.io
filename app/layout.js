import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { site } from "../lib/site";
import { GoogleAnalytics } from '@next/third-parties/google'

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    siteName: site.name,
    locale: site.locale,
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang={site.lang} dir={site.dir}>
      <body>
  
        <Header />
        <main className="container">{children}</main>
        <Footer />
      </body>
  <GoogleAnalytics gaId="G-H5NQX7NMTE" />
    </html>
  );
}
