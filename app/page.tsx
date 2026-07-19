import Link from "next/link";
import Image from "next/image";
import { ArrowIcon, DownloadIcon } from "@/components/icons";
import { CaseDiagram } from "@/components/case-diagram";
import { SectionHeading } from "@/components/section-heading";
import { SiteHeader } from "@/components/site-header";
import { portfolio } from "@/data/portfolio";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolio.person.name,
    jobTitle: portfolio.person.role,
    worksFor: { "@type": "Organization", name: portfolio.person.company },
    url: siteUrl,
    email: `mailto:${portfolio.person.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Ottawa", addressCountry: "CA" },
    sameAs: portfolio.socialLinks.map((link) => link.href),
    knowsAbout: ["Distributed systems", "Backend engineering", "Go", "Ruby", "Rust", "Edge computing", "Bot detection", "Cloud-native platforms", "Reliability engineering"],
  };

  return (
    <>
      <Link className="skip-link" href="#main">Skip to main content</Link>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero__grid shell">
            <div className="hero__copy">
              <p className="hero__eyebrow"><span /> Senior Software Engineer · Ottawa</p>
              <h1 id="hero-title">Systems that stay <em>composed</em> under pressure.</h1>
              <p className="hero__intro">{portfolio.person.intro}</p>
              <div className="hero__actions">
                <Link className="button button--dark" href="#work">Selected work <ArrowIcon /></Link>
                <a className="text-link" href={portfolio.resume.href} download={portfolio.resume.filename}>
                  Download résumé <DownloadIcon />
                </a>
              </div>
            </div>
            <figure className="portrait">
              <div className="portrait__frame">
                <Image
                  src="/michael-pruss-cutout.png"
                  alt="Portrait of Michael Pruss"
                  fill
                  priority
                  sizes="(max-width: 780px) 92vw, (max-width: 1050px) 42vw, 38rem"
                />
              </div>
              <figcaption>
                <span>Michael Pruss / 2026</span>
                <span>Ottawa, Canada</span>
              </figcaption>
            </figure>
          </div>
          <div className="hero__footer shell">
            <span>Backend · Cloud · Reliability</span>
            <Link href="#profile">Scroll to explore <span aria-hidden="true">↓</span></Link>
          </div>
        </section>

        <section className="profile section-pad shell" id="profile" aria-labelledby="profile-title">
          <SectionHeading index="01" eyebrow="Profile" title="Engineering for the moments when scale becomes real." />
          <div className="profile__content">
            <p className="profile__lead" id="profile-title">
              Michael is a backend-focused engineer who moves comfortably between system architecture, production detail, and technical leadership.
            </p>
            <div className="profile__body">
              <p>{portfolio.person.profile}</p>
              <p>
                Currently a Senior Software Engineer at Shopify, Michael previously served as a Principal Software Engineer at Dell Technologies after progressing through multiple engineering roles.
              </p>
              <a className="text-link text-link--accent" href={`mailto:${portfolio.person.email}`}>Discuss an engineering challenge <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <section className="metrics" aria-label="Selected impact metrics">
          <div className="metrics__grid shell">
            {portfolio.metrics.map((metric) => (
              <article className="metric" key={metric.label}>
                <p className="metric__value">{metric.value}</p>
                <h2>{metric.label}</h2>
                <p>{metric.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section-pad shell" id="experience" aria-labelledby="experience-title">
          <SectionHeading index="02" eyebrow="Experience" title="A career built around consequential systems." />
          <div className="timeline" id="experience-title">
            {portfolio.experience.map((item, index) => (
              <article className="timeline__item" key={item.company}>
                <div className="timeline__marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
                <p className="timeline__period">{item.period}</p>
                <div className="timeline__role">
                  <h3>{item.company}</h3>
                  <p>{item.role}</p>
                </div>
                <div className="timeline__detail">
                  <p>{item.summary}</p>
                  {"progression" in item && item.progression && (
                    <div className="promotion-path">
                      <p>Promotion path</p>
                      <ol aria-label={`Promotions at ${item.company}`}>
                        {item.progression.map((role, roleIndex) => (
                          <li key={role}>
                            <span>{String(roleIndex + 1).padStart(2, "0")}</span>
                            <strong>{role}</strong>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                  {item.technologies && (
                    <ul className="tag-list" aria-label={`${item.company} technologies`}>
                      {item.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="work section-pad" id="work" aria-labelledby="work-title">
          <div className="shell">
            <SectionHeading index="03" eyebrow="Selected work" title="Complex engineering, made operational." light />
            <div className="case-list" id="work-title">
              {portfolio.caseStudies.map((study) => (
                <article className="case-study" key={study.number}>
                  <div className="case-study__header">
                    <p><span>{study.number}</span> {study.eyebrow}</p>
                    <h3>{study.title}</h3>
                    <p className="case-study__summary">{study.summary}</p>
                  </div>
                  <CaseDiagram variant={study.diagram} />
                  <div className="case-study__narrative">
                    <div><h4>Challenge</h4><p>{study.challenge}</p></div>
                    <div><h4>Approach</h4><p>{study.approach}</p></div>
                    <div><h4>Outcome</h4><p>{study.outcome}</p></div>
                  </div>
                  <div className="case-study__footer">
                    <ul className="case-study__metrics" aria-label="Case study outcomes">
                      {study.metrics.map((metric) => <li key={metric}>{metric}</li>)}
                    </ul>
                    <ul className="tag-list tag-list--dark" aria-label="Case study technologies">
                      {study.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <p className="confidentiality-note">Selected work is described using public, non-confidential information only.</p>
          </div>
        </section>

        <section className="expertise section-pad shell" id="expertise" aria-labelledby="expertise-title">
          <SectionHeading index="04" eyebrow="Expertise" title="Depth in the backend. Range across the system." />
          <div className="expertise__grid" id="expertise-title">
            {portfolio.skillGroups.map((group, index) => (
              <article className="skill-group" key={group.title}>
                <p className="skill-group__number">0{index + 1}</p>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="principles section-pad" aria-labelledby="principles-title">
          <div className="shell">
            <SectionHeading index="05" eyebrow="Principles" title="How the work gets done matters." />
            <div className="principles__grid" id="principles-title">
              {portfolio.principles.map((principle) => (
                <article className="principle" key={principle.number}>
                  <span>{principle.number}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact__inner shell">
            <p className="contact__eyebrow">Have a complex system to untangle?</p>
            <h2 id="contact-title">Let&apos;s build something <em>dependable.</em></h2>
            <a className="contact__email" href={`mailto:${portfolio.person.email}`}>
              {portfolio.person.email}<ArrowIcon />
            </a>
            <div className="contact__footer">
              <p>{portfolio.person.location}<br />Available for thoughtful engineering conversations.</p>
              <nav aria-label="Social links">
                {portfolio.socialLinks.map((link) => (
                  <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label} <span aria-hidden="true">↗</span></a>
                ))}
                <a href={portfolio.resume.href} download={portfolio.resume.filename}>Résumé <DownloadIcon /></a>
              </nav>
              <p>© {new Date().getFullYear()} Michael Pruss<br />Built with care in Ottawa.</p>
            </div>
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
