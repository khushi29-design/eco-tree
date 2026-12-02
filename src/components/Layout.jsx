/** Layout.jsx — wraps every page: skip link, header, main content (with a soft page transition), footer, EcoBot. */
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import Header from "./Header";
import Footer from "./Footer";

// EcoBot loads after the page so it never slows down the first paint
const EcoBot = dynamic(() => import("@/chatbot/EcoBot"), { ssr: false });

export default function Layout({ children }) {
  const { asPath } = useRouter();
  const key = asPath.split(/[?#]/)[0];
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" key={key} className="page-enter" tabIndex={-1}>{children}</main>
      <Footer />
      <EcoBot />
    </>
  );
}
