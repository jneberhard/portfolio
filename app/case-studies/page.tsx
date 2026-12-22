import type { Metadata } from "next";
import Link from "next/link";
import ContactModal from "../contact-modal";
import { caseStudies } from "./case-study-data";

export const metadata: Metadata = {
  title: "Software Development Case Studies | Jim Eberhard",
  description:
    "Explore Jim Eberhard's software development case studies, including project challenges, architecture decisions, technical implementation, and outcomes.",
};

/** Index of every detailed project case study available in the portfolio. */
export default function CaseStudiesPage() {
  return (
    <>
      <header className="site-header shell case-studies-header">
        <div className="brand-cluster">
          <Link
            className="mark"
            href="/"
            aria-label="Return to Jim Eberhard's portfolio"
          >
            JE
          </Link>
        </div>
        <span className="site-name">Jim Eberhard / Case Studies</span>
        <nav aria-label="Case studies navigation">
          <Link href="/#work">Selected works</Link>
          <Link href="/#about">About</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
      </header>

      <main className="case-studies-main">
        <section
          className="case-studies-hero shell"
          aria-labelledby="case-studies-title"
        >
          <div>
            <p className="eyebrow">Architecture · Decisions · Outcomes</p>
            <h1 id="case-studies-title">
              Project <em>case studies.</em>
            </h1>
          </div>
          <div className="case-studies-introduction">
            <p>
              A closer look at how I translate real-world requirements into
              secure, maintainable software—from the initial challenge through
              architecture, implementation, and results.
            </p>
            <span>
              {String(caseStudies.length).padStart(2, "0")} detailed projects
            </span>
          </div>
        </section>

        <section
          className="case-studies-list shell"
          aria-label="Available project case studies"
        >
          {caseStudies.map((caseStudy) => (
            <article className="case-study-preview" key={caseStudy.slug}>
              <div className="case-study-preview-index">
                <span>{caseStudy.number}</span>
                <p>{caseStudy.category}</p>
              </div>

              <div className="case-study-preview-copy">
                <h2>{caseStudy.title}</h2>
                <p>{caseStudy.summary}</p>
                <ul aria-label={`${caseStudy.title} technologies`}>
                  {caseStudy.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>

              <div className="case-study-preview-actions">
                <Link href={`/case-studies/${caseStudy.slug}`}>
                  Read case study <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={caseStudy.liveHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {caseStudy.liveLabel ?? "Live project"} <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={caseStudy.repositoryHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  Repository <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="site-footer case-studies-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <p className="footer-kicker">Want to discuss the work?</p>
              <p className="footer-title">
                Let&apos;s talk about the <em>details.</em>
              </p>
            </div>
            <div className="footer-actions">
              <ContactModal />
              <Link className="case-study-back" href="/#work">
                Back to selected works <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>Jim Eberhard © 2026</span>
            <span>{caseStudies.length} project case studies</span>
            <Link href="/privacy">Privacy</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
