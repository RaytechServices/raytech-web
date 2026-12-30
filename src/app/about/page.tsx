import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  GUIDE_AUTHORITY,
  GUIDE_CLOSE,
  GUIDE_EMPATHY,
  GUIDE_TITLE,
  WHO_LINE,
} from "@/lib/home-content";
import { pageMetadata } from "@/lib/metadata";
import { CTA_HREF, CTA_LABEL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About | Raytech Services",
  description:
    "Raytech Services is a local shop in Shelbyville, Kentucky, helping small businesses, churches, and nonprofits since about 2009.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section className="section">
          <div className="wrap story-grid">
            <figure className="photo-figure">
              <Image
                src="/images/adam-rooftop.jpg"
                alt="Adam Raymer-Brown, owner of Raytech Services"
                width={622}
                height={709}
                sizes="(max-width: 959px) 100vw, 40vw"
              />
              <figcaption className="photo-caption">
                Adam Raymer-Brown, owner of Raytech Services
              </figcaption>
            </figure>
            <div>
              <h1 className="page-title">About Raytech Services</h1>
              <h2>{GUIDE_TITLE}</h2>
              <p className="lede">{GUIDE_EMPATHY}</p>
              <p className="measure">{GUIDE_AUTHORITY}</p>
              <p className="measure">{WHO_LINE}</p>
            </div>
          </div>
        </section>

        <section className="section paper-deep">
          <div className="wrap story-grid">
            <div>
              <h2>How we work</h2>
              <p className="measure">{GUIDE_CLOSE}</p>
              <div className="hero-actions" style={{ marginTop: 24 }}>
                <Link className="btn btn-primary" href={CTA_HREF}>
                  {CTA_LABEL}
                </Link>
              </div>
            </div>
            <figure className="photo-figure">
              <Image
                src="/images/team.jpg"
                alt="The Raytech Services team standing outdoors"
                width={1600}
                height={1068}
                sizes="(max-width: 959px) 100vw, 50vw"
              />
              <figcaption className="photo-caption">
                The Raytech Services team
              </figcaption>
            </figure>
          </div>
        </section>

        {/*
          A real photo of the team at work can go here when one exists in public/.
          No image is shown until then.
        */}
      </main>
      <SiteFooter />
    </>
  );
}
