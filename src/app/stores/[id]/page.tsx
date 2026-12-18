import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import gems from "../../../../data/gems.json";
import stores from "../../../../data/stores.json";

export function generateStaticParams() {
  return stores.map((store) => ({ id: store.id }));
}

export default function StoreDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<main className="storeDetailPage" aria-busy="true"><p>Opening the boutique…</p></main>}>
      <StoreDetails params={params} />
    </Suspense>
  );
}

async function StoreDetails({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const store = stores.find((item) => item.id === id);
  if (!store) notFound();

  const collection = gems.filter((gem) => store.gemIds.includes(gem.id));

  return (
    <main className="storeDetailPage">
      <Link className="backLink" href="/stores">← All boutiques</Link>
      <div className="storeDetailLayout">
        <figure className="storeDetailVisual">
          <Image
            src={store.image}
            alt={`${store.name} illustrative boutique photograph`}
            fill
            priority
            sizes="(max-width: 760px) 100vw, 52vw"
            className="editorialImage"
          />
          <figcaption>Illustrative collection photography</figcaption>
        </figure>
        <section className="storeDetailCopy reveal delayOne">
          <p className="storePlace">{store.place}</p>
          <h1>{store.name}</h1>
          <p className="storeDescription">{store.description}</p>
          <dl className="storeFacts">
            <div><dt>Address</dt><dd>{store.address}</dd></div>
            <div><dt>Hours</dt><dd>{store.hours}</dd></div>
            <div><dt>Contact</dt><dd>{store.contact}</dd></div>
          </dl>
          <p className="sampleDisclaimer">This is an imagined boutique. Location and opening details are sample data.</p>
          <Link className="button" href={`/contact?store=${encodeURIComponent(store.name)}`}>
            Ask about a visit <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>

      <section className="storeCollection">
        <div className="sectionHeading">
          <h2>A few pieces from the archive</h2>
          <Link className="textLink" href="/gems">See all stones <span aria-hidden="true">↗</span></Link>
        </div>
        <div className="storeGemGrid">
          {collection.map((gem) => (
            <Link className="storeGem" href={`/gems/${gem.id}`} key={gem.id}>
              <span className="storeGemImage">
                <Image
                  src={gem.image}
                  alt={`${gem.name} illustrative collection photograph`}
                  fill
                  sizes="(max-width: 600px) 86vw, 26vw"
                  className="editorialImage"
                />
              </span>
              <span className="storeGemMeta">
                <span>{gem.name}</span>
                <span>{gem.carat} <span aria-hidden="true">↗</span></span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
