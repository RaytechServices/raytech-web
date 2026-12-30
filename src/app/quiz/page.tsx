import type { Metadata } from "next";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import QuizApp from "./QuizApp";

export const metadata: Metadata = pageMetadata({
  title: "Where does work get stuck? | Raytech Services",
  description:
    "A practical check for small businesses, churches, and nonprofits. Find what could work better—no email required to see results.",
  path: "/quiz",
});

export default function QuizPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <QuizApp />
      </main>
      <SiteFooter />
    </>
  );
}
