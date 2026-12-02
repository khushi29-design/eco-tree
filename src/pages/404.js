/** 404 — page not found (Hostinger serves this via .htaccess for any unknown address). */
import Link from "next/link";
import Seo from "@/components/Seo";
import { IconArrow } from "@/components/Icons";

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found | EcoTree Logics" description="This page could not be found." path="/404/" noindex />
      <section className="section not-found">
        <div className="container">
          <p className="not-found__code" aria-hidden="true">404</p>
          <p className="eyebrow">Page not found</p>
          <h1>This trail doesn&apos;t lead anywhere.</h1>
          <p className="lead">The page may have moved. Let&apos;s get you back on the path.</p>
          <div className="btn-row">
            <Link className="btn btn--dark" href="/">Back to home <span className="arrow"><IconArrow /></span></Link>
            <Link className="btn btn--ghost" href="/capabilities/">Our services</Link>
            <Link className="btn btn--ghost" href="/contact/">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
