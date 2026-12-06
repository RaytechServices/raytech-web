import type { Metadata } from "next";
import Image from "next/image";
import "./mockup.css";

const PHONE = "(502) 229-7527";
const PHONE_HREF = "tel:+15022297527";
const EMAIL = "adam@raytech.co";
const EMAIL_HREF = "mailto:adam@raytech.co?subject=Let%27s%20talk%20%E2%80%94%20RayTech";
const ADDRESS = "401 4th Street, Shelbyville, KY 40065";

export const metadata: Metadata = {
  title: "Homepage preview | RayTech Services",
  description:
    "A design preview of the RayTech Services homepage. The live homepage is unchanged.",
  robots: { index: false, follow: false },
};

export default function HomepageMockup() {
  return (
    <div className="rt-mock" id="top">
      <a className="m-skip" href="#main">
        Skip to content
      </a>

      <div className="m-bar">
        <div className="m-wrap m-bar-inner">
          <p>Design preview. The live homepage is unchanged.</p>
          <a href="/">Open the current homepage</a>
        </div>
      </div>

      <header className="m-header">
        <div className="m-wrap m-header-inner">
          <a className="m-brand" href="#top" aria-label="RayTech Services preview">
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={212}
              height={69}
              priority
            />
          </a>
          <nav className="m-nav" aria-label="Preview">
            <a href="#story">The story</a>
            <a href="#work">The work</a>
            <a href="#how">How we work</a>
            <a href="/">Current homepage</a>
          </nav>
          <details className="m-menu">
            <summary>
              <span className="m-menu-open">Menu</span>
              <span className="m-menu-close">Close</span>
            </summary>
            <nav className="m-menu-panel" aria-label="Preview">
              <a href="#story">The story</a>
              <a href="#work">The work</a>
              <a href="#how">How we work</a>
              <a href="/">Current homepage</a>
            </nav>
          </details>
        </div>
      </header>

      <main id="main">
        <section className="m-hero" aria-label="Welcome">
          <div className="m-hero-photo">
            <Image
              src="/images/team.jpg"
              alt="The RayTech Services team outdoors in matching shirts"
              fill
              priority
              sizes="100vw"
            />
          </div>
          <div className="m-wrap m-hero-wrap">
            <div className="m-plate">
              <h1 className="m-enter">
                Real humans.
                <br />
                Real follow-through.
              </h1>
              <p className="m-enter m-enter-2">
                Local technology people in Shelbyville since about 2009.
              </p>
              <div className="m-hero-actions m-enter m-enter-3">
                <a className="m-btn" href={EMAIL_HREF}>
                  Let’s talk
                </a>
                <a className="m-text-action" href="#work">
                  See the work
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="m-section" id="story">
          <div className="m-wrap">
            <h2>A local shop, not a ticket mill.</h2>
            <div className="m-story">
              <div className="m-frame">
                <Image
                  src="/images/adam-rooftop.jpg"
                  alt="Adam Raymer-Brown, owner of RayTech Services"
                  width={622}
                  height={709}
                  sizes="(max-width: 60rem) 100vw, 32rem"
                />
              </div>
              <div className="m-letter">
                <p>
                  I’m Adam Raymer-Brown. I run RayTech Services LLC out of
                  Shelbyville, Kentucky — and I care that tech gives you
                  freedom, not frustration.
                </p>
                <p>
                  We’ve been at this since about 2009: networks you can stand
                  in front of, cameras that actually record, clean standards
                  instead of reinventing every closet, and a human who follows
                  up when something’s open.
                </p>
                <p>
                  If you’re a church secretary, a lawyer, or anyone running a
                  small office that needs calm, reliable systems — we speak
                  plain English and show up.
                </p>
                <p className="m-fill" data-fill="audience">
                  Placeholder, not a claim: offices of about 5 to 25 people,
                  churches, and nonprofits.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="m-section m-field" id="work">
          <div className="m-wrap">
            <h2>Clear work. Clear care.</h2>
            <p className="m-lede">
              After you know who we are — here’s how we help. Package names
              and pricing are a conversation, not a mystery menu.
            </p>
            <div className="m-rows">
              <article className="m-row">
                <h3>Infrastructure done right</h3>
                <p>
                  Networks, Wi‑Fi, security cameras, and closet cleanup — a
                  standard stack, not a new invention every job.
                </p>
              </article>
              <article className="m-row">
                <h3>Ongoing care</h3>
                <p>
                  We maintain what we install. Health checks, backups that get
                  tested, and priority when something breaks.
                </p>
              </article>
              <article className="m-row">
                <h3>Projects with a finish line</h3>
                <p>
                  Scoped work with clear outcomes — so you’re not living in
                  open hourly surprises.
                </p>
              </article>
            </div>
            <p className="m-fill" data-fill="proof">
              Placeholder: no package names, prices, or client stories are
              published on the current site.
            </p>
          </div>
        </section>

        <section className="m-section" id="how">
          <div className="m-wrap">
            <h2>Simple rules. Nothing slips.</h2>
            <p className="m-lede">
              The way the shop runs is the product — not jargon.
            </p>
            <ol className="m-rules">
              <li>
                <div>
                  <strong>Infrastructure first</strong>
                  <span>
                    A rack you can stand in front of. Real gear, real labels.
                  </span>
                </div>
              </li>
              <li>
                <div>
                  <strong>Standard stack</strong>
                  <span>
                    Same checklists, same quality bar — less chaos next visit.
                  </span>
                </div>
              </li>
              <li>
                <div>
                  <strong>Human close</strong>
                  <span>We don’t leave without next steps written down.</span>
                </div>
              </li>
              <li>
                <div>
                  <strong>Follow-through</strong>
                  <span>
                    Open items get an owner. Quotes don’t rot in silence.
                  </span>
                </div>
              </li>
            </ol>
            <dl className="m-facts">
              <div>
                <dt>Since about 2009</dt>
                <dd>Serving central Kentucky</dd>
              </div>
              <div>
                <dt>Shelbyville, KY</dt>
                <dd>{ADDRESS}</dd>
              </div>
              <div>
                <dt>Local + remote</dt>
                <dd>Shelby County and the Louisville–Lexington corridor</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="m-section m-close" id="talk">
          <div className="m-wrap">
            <h2>Let’s talk.</h2>
            <p className="m-lede">
              Tell us what’s noisy — tech, cameras, the closet, the stress.
              We’ll answer like neighbors who know racks.
            </p>
            <a className="m-sign" href={EMAIL_HREF}>
              {EMAIL}
            </a>
            <div className="m-contact">
              <a href={PHONE_HREF}>{PHONE}</a>
              <address className="m-address">{ADDRESS}</address>
            </div>
          </div>
        </section>
      </main>

      <footer className="m-footer">
        <div className="m-wrap m-footer-inner">
          <div className="m-footer-brand">
            <Image
              src="/images/logo-mark.png"
              alt="RayTech Services"
              width={180}
              height={59}
            />
            <p>RayTech Services, LLC</p>
            <p>{ADDRESS}</p>
            <p>
              <a href={PHONE_HREF}>{PHONE}</a>
            </p>
            <p>
              <a href={EMAIL_HREF}>{EMAIL}</a>
            </p>
          </div>
          <nav className="m-footer-nav" aria-label="Footer">
            <a href="#story">The story</a>
            <a href="#work">The work</a>
            <a href="#talk">Let’s talk</a>
            <a href="/">Current homepage</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
