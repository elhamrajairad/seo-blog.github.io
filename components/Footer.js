import { footerText } from "../lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>{footerText()}</p>
      </div>
    </footer>
  );
}
