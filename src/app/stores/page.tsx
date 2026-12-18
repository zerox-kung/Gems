import Image from "next/image";
import Link from "next/link";
import stores from "../../../data/stores.json";

export default function StoresPage() {
  return (
    <main className="storePage">
      <section className="storeIndexHero">
        <div className="storeIndexCopy reveal">
          <h1>Good stones,<br />better in person.</h1>
          <p>Three imagined rooms for taking your time. Each boutique has a small edit from the Gemora archive.</p>
        </div>
        <Link className="storeHeroLink" href="#boutiques" aria-label="Browse the sample boutiques">
          <figure className="storeIndexImage reveal delayOne">
            <Image
              src="/images/seafoam-tourmaline.jpg"
              alt="Jewelled pieces arranged across a green leaf"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 42vw"
              className="editorialImage"
            />
            <figcaption>Browse three boutiques <span aria-hidden="true">↓</span></figcaption>
          </figure>
        </Link>
      </section>

      <section className="storeIndex" id="boutiques" aria-label="Gemora sample boutiques">
        {stores.map((store) => (
          <article className="storeEntry reveal" key={store.id}>
            <Link
              className="storePortrait"
              href={`/stores/${store.id}`}
              aria-label={`View ${store.name} boutique`}
            >
              <Image
                src={store.image}
                alt={`${store.name} illustrative boutique photograph`}
                fill
                sizes="(max-width: 760px) 100vw, 38vw"
                className="editorialImage"
              />
              <span>Meet the boutique <span aria-hidden="true">↗</span></span>
            </Link>
            <div className="storeEntryCopy">
              <p className="storePlace">{store.place}</p>
              <h2><Link href={`/stores/${store.id}`}>{store.name}</Link></h2>
              <p>{store.description}</p>
              <dl className="storeFacts">
                <div><dt>Address</dt><dd>{store.address}</dd></div>
                <div><dt>Hours</dt><dd>{store.hours}</dd></div>
                <div><dt>Contact</dt><dd>{store.contact}</dd></div>
              </dl>
              <Link className="textLink" href={`/stores/${store.id}`}>
                Explore this room <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        ))}
        <p className="sampleDisclaimer">Boutiques, addresses, hours, and collection photography are illustrative sample data for this learning project.</p>
      </section>
    </main>
  );
}
