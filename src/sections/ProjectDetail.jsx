/** ProjectDetail.jsx — shared layout for individual project pages. Content: src/data/projects.js + media.js */
import Link from "next/link";
import Seo from "@/components/Seo";
import PageHero from "@/components/PageHero";
import SectionHead from "@/components/SectionHead";
import { Stat } from "@/components/Counter";
import VideoPlayer from "@/components/VideoPlayer";
import EnquiryForm from "@/components/EnquiryForm";
import { Reveal } from "@/components/Reveal";
import { IconArrow } from "@/components/Icons";
import GalleryGrid from "@/sections/GalleryGrid";
import { getProject, projects } from "@/data/projects";
import { photos, videos } from "@/data/media";
import { breadcrumbSchema, articleSchema } from "@/utils/schema";

export default function ProjectDetail({ slug }) {
  const p = getProject(slug);
  const other = projects.find((x) => x.slug !== slug);
  const path = `/projects/${p.slug}/`;
  const crumbs = [{ label: "Home", href: "/" }, { label: "Initiatives", href: "/projects/" }, { label: p.name, href: path }];
  const projectPhotos = photos.filter((ph) => ph.project === p.slug);
  const video = videos.find((v) => v.file === p.video);

  return (
    <>
      <Seo title={p.seoTitle} description={p.seoDescription} path={path} image={`${p.heroImage}.webp`} imageAlt={p.heroAlt} type="article"
        schema={[breadcrumbSchema(crumbs), articleSchema({ title: p.seoTitle, description: p.seoDescription, path, image: `${p.heroImage}.webp` })]} />
      <PageHero crumbs={crumbs} eyebrow={p.location} title={p.name} intro={p.tagline + "."} image={p.heroImage} imageAlt={p.heroAlt}>
        <a className="btn btn--primary" href="#enquire">Have a site like this? <span className="arrow"><IconArrow /></span></a>
      </PageHero>

      <section className="figures-bar" aria-label="Project figures">
        <div className="container">
          <div className="figures-bar__inner">
            <span className="chip chip--gold">{p.figureLabel}</span>
            <div className="figures-bar__stats">
              {p.figures.map((f) => <Stat key={f.label} value={f.value} decimals={f.decimals || 0} suffix={f.suffix} label={f.label} />)}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Our scope" title="What we do here." intro={p.summary} />
            <p className="muted"><strong>Role:</strong> {p.role}</p>
          </div>
          <ol className="workstreams">
            {p.workstreams.map((w, i) => (
              <Reveal as="li" className="workstream" key={w.title} delay={i * 0.06}>
                <span className="workstream__num">0{i + 1}</span>
                <div><h3>{w.title}</h3><p>{w.text}</p></div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {video && (
        <section className="section section--dark">
          <div className="container">
            <SectionHead eyebrow="From the air" title={video.title} />
            <VideoPlayer {...video} />
          </div>
        </section>
      )}

      {p.transfers && (
        <section className="section section--dark">
          <div className="container split">
            <SectionHead eyebrow="How this experience transfers" title="What this work can do for your site." />
            <Reveal><ul className="check-list">{p.transfers.map((t) => <li key={t}>{t}</li>)}</ul></Reveal>
          </div>
        </section>
      )}

      {projectPhotos.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionHead eyebrow="Project gallery" title="On the ground." action={{ href: "/gallery/", label: "Full gallery" }} />
            <GalleryGrid items={projectPhotos} />
          </div>
        </section>
      )}

      <section className="section section--stone" id="enquire">
        <div className="container split split--top">
          <div className="enquire-intro">
            <p className="eyebrow">Project enquiry</p>
            <h2>Have a site like this?</h2>
            <p className="lead">Start with one site. We will walk it with you, read its land, water and life, and propose what it needs.</p>
            {other && <p><Link className="text-link" href={`/projects/${other.slug}/`}>Next initiative: {other.name} <span className="arrow"><IconArrow /></span></Link></p>}
          </div>
          <EnquiryForm type="project" preset={p.name} />
        </div>
      </section>
    </>
  );
}
