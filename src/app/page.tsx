import Image from "next/image";
import { Booking } from "@/components/Booking";
import { Gallery } from "@/components/Gallery";
import { Menu } from "@/components/Menu";
import { Nav } from "@/components/Nav";
import { faqs, jewellery, marquee, packages, quotes, studio } from "@/lib/content";
import { seoDescription, siteUrl } from "@/lib/seo";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BeautySalon",
      "@id": `${siteUrl}/#salon`,
      name: studio.name,
      alternateName: ["Kalaiarasi parlour", "Kalaiarasi's parlour"],
      description: seoDescription,
      url: siteUrl,
      image: `${siteUrl}/images/hero-portrait.jpg`,
      email: studio.email,
      telephone: studio.phoneTel,
      founder: { "@type": "Person", name: studio.owner },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Valliyur",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      areaServed: [
        { "@type": "City", name: "Valliyur" },
        { "@type": "AdministrativeArea", name: "Tirunelveli district" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "10:00",
          closes: "20:00",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Saturday", "Sunday"],
          opens: "09:00",
          closes: "20:00",
        },
      ],
      makesOffer: [
        "Bridal makeup",
        "Normal makeup",
        "Makeover",
        "Party makeup",
        "Facial",
        "Hair",
        "Mehendi",
        "Nails",
        "Brow shaping",
      ].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
    {
      "@type": "JewelryStore",
      "@id": `${siteUrl}/#jewellery`,
      name: `${studio.name} imitation jewellery`,
      description:
        "Imitation jewellery sale and rental, a separate business shown on the KAVÉRA website, based in Valliyur.",
      url: `${siteUrl}/#jewellery`,
      email: studio.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Valliyur",
        addressRegion: "Tamil Nadu",
        addressCountry: "IN",
      },
      areaServed: { "@type": "AdministrativeArea", name: "Tirunelveli district" },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: studio.name,
      alternateName: ["Kalaiarasi parlour", "Kalaiarasi's parlour"],
      url: siteUrl,
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: item.answer },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Nav />
      <main id="content">
        <section className="hero shell" id="top">
          <div className="hero-copy">
            <p className="kicker rise d1">{studio.tagline}</p>
            <h1>
              <span className="line">
                <span>Your beauty,</span>
              </span>
              <span className="line">
                <span>our passion</span>
              </span>
            </h1>
            <p className="place-line rise d2">
              Kalaiarasi&apos;s parlour · Ladies salon · {studio.place} · Est. {studio.established}
            </p>
            <p className="lede rise d2">
              Kalaiarasi&apos;s parlour in Valliyur for bridal makeup, normal makeup, makeovers, and
              salon services, across {studio.area}. Facials, hair, mehendi, nails, and brows are still
              on the menu. Imitation jewellery sale and rental are a separate business, shown on this
              site.
            </p>
            <div className="hero-actions rise d3">
              <a className="btn" href="#visit">
                Book a sitting
              </a>
              <a className="btn ghost" href="#menu">
                See the menu
              </a>
              <a className="btn ghost" href={studio.shopUrl}>
                Shop products
              </a>
            </div>
            <a className="scroll-hint rise d3" href="#atelier">
              Scroll
              <i />
            </a>
          </div>
          <div className="hero-visual">
            <div className="hero-frame">
              <Image
                className="hero-photo"
                src="/images/hero-portrait.jpg"
                alt="Bridal makeup from Kalaiarasi's parlour, KAVÉRA in Valliyur"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 46vw"
              />
            </div>
            <aside className="hero-card">
              <span>Now booking</span>
              <strong>Bridal makeup</strong>
              <p>Wedding-day makeup, booked as its own sitting.</p>
            </aside>
          </div>
        </section>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...marquee, ...marquee].map((item, index) => (
              <span key={`${item}-${index}`}>
                {item}
                <b />
              </span>
            ))}
          </div>
        </div>

        <section className="section" id="atelier">
          <div className="shell about">
            <div className="reveal">
              <p className="kicker">01 — About</p>
              <h2>Kalaiarasi&apos;s parlour for makeup and bridal work in Valliyur.</h2>
              <p className="lede">
                {studio.name} is {studio.owner}&apos;s ladies parlour based in {studio.place}, started
                in {studio.established}. Salon services, bridal makeup, normal makeup, and makeovers
                are booked for women across {studio.area}.
              </p>
              <p className="lede second">
                Facials, hair, mehendi, nails, and brows remain available as salon services. Imitation
                jewellery sale and rental are a separate business, shown further down this page.
              </p>
              <div className="stats">
                <div className="stat">
                  <strong>{studio.established}</strong>
                  <span>Started in Valliyur</span>
                </div>
                <div className="stat">
                  <strong>10</strong>
                  <span>Beauty services on the menu</span>
                </div>
                <div className="stat">
                  <strong>2</strong>
                  <span>Imitation jewellery, sale and rental</span>
                </div>
              </div>
            </div>
            <figure className="about-photo reveal">
              <Image
                src="/images/bridal-look.jpg"
                alt="Bridal makeup portrait with a gold maang tikka and a rose lip, from KAVÉRA"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <figcaption>Bridal makeup</figcaption>
            </figure>
          </div>
        </section>

        <section className="section menu-section" id="menu">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="kicker">02 — Menu</p>
                <h2>
                  Salon menu for
                  <br />
                  makeup, hair, and skin.
                </h2>
              </div>
              <p className="lede">
                Bridal makeup, normal makeup, and makeovers, together with facials, hair, mehendi, nails,
                and brows in Valliyur and across {studio.area}.
              </p>
            </div>
            <Menu />
          </div>
        </section>

        <section className="section jewellery-section" id="jewellery">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="kicker">03 — Jewellery</p>
                <h2>Imitation jewellery for sale and rent.</h2>
              </div>
              <p className="lede">
                A separate imitation jewellery business, displayed on this website. Sale and rental are
                asked for on their own, apart from makeup and the salon menu.
              </p>
            </div>
            <div className="jewellery-grid">
              {jewellery.map((item, index) => (
                <article
                  key={item.name}
                  className="jewellery-card reveal"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <p className="kicker">{item.time}</p>
                  <h3>{item.name}</h3>
                  <p>{item.note}</p>
                  <p className="price">{item.price}</p>
                  <a href="#visit">Ask about this imitation jewellery</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="kicker">04 — Sittings</p>
                <h2>Ways to book.</h2>
              </div>
            </div>
            <div className="packages">
              {packages.map((item, index) => (
                <article
                  key={item.name}
                  className={item.featured ? "package featured reveal" : "package reveal"}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <p className="kicker">{item.time}</p>
                  <h3>{item.name}</h3>
                  <p>{item.detail}</p>
                  <p className="price">{item.price}</p>
                  <a href="#visit">Request this sitting</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="gallery">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="kicker">05 — Gallery</p>
                <h2>Recent work.</h2>
              </div>
              <p className="lede">Tap a photograph. Arrow keys move through the set.</p>
            </div>
            <Gallery />
          </div>
        </section>

        <section className="section notes">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="kicker">06 — Notes</p>
                <h2>From the book.</h2>
              </div>
            </div>
            <div className="quotes">
              {quotes.map((quote, index) => (
                <blockquote
                  key={quote.name}
                  className="quote reveal"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <p>{quote.text}</p>
                  <footer>{quote.name}</footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="faq">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="kicker">07 — FAQ</p>
                <h2>Salon, bridal, and jewellery questions.</h2>
              </div>
            </div>
            <div className="faq">
              {faqs.map((item) => (
                <details key={item.question} className="faq-item reveal">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="visit">
          <div className="shell book-grid">
            <div className="reveal">
              <p className="kicker">08 — Visit</p>
              <h2>Book salon, bridal makeup, or jewellery.</h2>
              <p className="lede second">
                Tell us the salon service or the imitation jewellery request, and the day. This page does
                not store the request. Email or call the studio to hold the sitting. Monday is closed.
              </p>
              <Booking />
            </div>
            <aside className="visit-card reveal">
              <div className="visit-photo">
                <Image
                  src="/images/bridal-look.jpg"
                  alt="Bridal makeup portrait with a gold maang tikka and a rose lip, from KAVÉRA"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                />
              </div>
              <div className="visit-body">
                <p className="kicker">Valliyur</p>
                <address>
                  {studio.address.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
                <p className="map-note">{studio.mapNote}</p>
                <table className="hours">
                  <tbody>
                    {studio.hours.map((row) => (
                      <tr key={row.days}>
                        <td>{row.days}</td>
                        <td>{row.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="visit-links">
                  <a href={`tel:${studio.phoneTel}`}>{studio.phoneDisplay}</a>
                  <a href={`mailto:${studio.email}`}>{studio.email}</a>
                  <a href={studio.shopUrl}>Shop beauty products</a>
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="shell footer-grid">
          <div>
            <span className="mark">{studio.mark}</span>
            <strong>{studio.name}</strong>
            <p className="footer-tag">
              {studio.tagline} · Est. {studio.established}
            </p>
          </div>
          <address>
            {studio.address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <nav aria-label="Footer">
            <a href="#atelier">About</a>
            <a href="#menu">Menu</a>
            <a href="#jewellery">Jewellery</a>
            <a href="#gallery">Gallery</a>
            <a href="#visit">Visit</a>
            <a href={studio.shopUrl}>Shop products</a>
          </nav>
        </div>
        <p className="watermark">{studio.name}</p>
        <p className="legal">© 2026 {studio.name} by {studio.owner}</p>
      </footer>
    </>
  );
}
