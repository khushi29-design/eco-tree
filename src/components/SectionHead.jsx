/** SectionHead.jsx — eyebrow + word-reveal heading + optional short intro and action link. */
import Link from "next/link";
import { Reveal, SplitWords } from "./Reveal";
import { IconArrow } from "./Icons";

export default function SectionHead({ eyebrow, title, intro, id, align, action }) {
  const cls = `section-head ${align === "center" ? "section-head--center" : ""} ${action ? "section-head--row" : ""}`;
  const body = (
    <>
      {eyebrow && <Reveal as="p" className="eyebrow">{eyebrow}</Reveal>}
      <SplitWords as="h2" id={id} text={title} />
      {intro && <Reveal as="p" className="lead" delay={0.12}>{intro}</Reveal>}
    </>
  );
  if (!action) return <div className={cls}>{body}</div>;
  return (
    <div className={cls}>
      <div>{body}</div>
      <Reveal delay={0.2}>
        <Link className="text-link" href={action.href}>{action.label} <span className="arrow"><IconArrow /></span></Link>
      </Reveal>
    </div>
  );
}
