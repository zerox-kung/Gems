import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="siteFooter">
      <Link className="brand" href="/">
        <span>G</span>emora
      </Link>
      <p>A sample gemstone and boutique archive.</p>
      <Link href="/stores">Find a boutique ↗</Link>
      <Link href="/contact">Start a conversation ↗</Link>
    </footer>
  );
}
