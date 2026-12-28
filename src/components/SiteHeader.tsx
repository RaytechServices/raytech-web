import Image from "next/image";
import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">
          <Image
            src="/images/logo.png"
            alt="RayTech Services"
            width={160}
            height={40}
            priority
          />
          <span>Shelbyville, KY</span>
        </Link>
        <nav className="nav" aria-label="Primary">
          <Link href="/#story">Story</Link>
          <Link href="/#offers">What we do</Link>
          <Link href="/#how">How we work</Link>
          <Link className="btn btn-primary" href="/#talk">
            Let’s talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
