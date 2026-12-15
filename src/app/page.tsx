import Image from "next/image";
import { Booking } from "@/components/Booking";
import { Gallery } from "@/components/Gallery";
import { Menu } from "@/components/Menu";
import { Nav } from "@/components/Nav";
import { Stat } from "@/components/Stat";
import { marquee, packages, quotes, studio } from "@/lib/content";

export default function Home() {
  return (
    <>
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
              {studio.place} · Est. {studio.established}
            </p>
            <p className="lede rise d2">
              Makeup, hair, mehendi, and skin, in a studio that books by appointment. Come for a Tuesday
              facial, or the morning of the wedding.
            </p>
            <div className="hero-actions rise d3">
              <a className="btn" href="#visit">
                Book a chair
              </a>
              <a className="btn ghost" href="#menu">
                See the menu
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
                alt="Woman with soft glam makeup and loose dark waves in warm window light"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 46vw"
              />
            </div>
            <aside className="hero-card">
              <span>Now booking</span>
              <strong>Winter bridal sittings</strong>
              <p>Trials are held on weekday mornings, one bride at a time.</p>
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
              <p className="kicker">01 — The studio</p>
              <h2>Still a small room, on purpose.</h2>
              <p className="lede">
                {studio.name} opened in {studio.established} in {studio.place}.
                The mirrors are brass, the chairs are blush, and the morning book holds one bride.
              </p>
              <p className="lede second">
                The person who talks through the look is the person who finishes it. Colour starts with a
                patch test. A lip chosen at the trial is the lip on the wedding morning.
              </p>
              <div className="stats">
                <div className="stat">
                  <strong>{studio.established}</strong>
                  <span>Opened in Tirunelveli</span>
                </div>
                <Stat value={8} label="Artists in the room" />
                <Stat value={6} label="Days open each week" />
              </div>
            </div>
            <figure className="about-photo reveal">
              <Image
                src="/images/parlour-interior.jpg"
                alt="Blush velvet chairs and brass mirrors inside Kaldhar"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <figcaption>The room, late afternoon</figcaption>
            </figure>
          </div>
        </section>

        <section className="section menu-section" id="menu">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="kicker">02 — Menu</p>
                <h2>Priced before you sit.</h2>
              </div>
              <p className="lede">
                Bridal work is quoted after a trial. Threading has a few walk-in chairs after 4. Everything
                else is booked.
              </p>
            </div>
            <Menu />
          </div>
        </section>

        <section className="section">
          <div className="shell">
            <div className="section-head reveal">
              <div>
                <p className="kicker">03 — Sittings</p>
                <h2>Three ways to book the hour.</h2>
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
                <p className="kicker">04 — Gallery</p>
                <h2>Recent work from the chair.</h2>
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
                <p className="kicker">05 — Notes</p>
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

        <section className="section" id="visit">
          <div className="shell book-grid">
            <div className="reveal">
              <p className="kicker">06 — Visit</p>
              <h2>Ask for the chair.</h2>
              <p className="lede second">
                Tell us the service and the day. We confirm by phone during studio hours. Monday the room is
                dark.
              </p>
              <Booking />
            </div>
            <aside className="visit-card reveal">
              <div className="visit-photo">
                <Image
                  src="/images/bridal-look.jpg"
                  alt="Bridal portrait with a gold maang tikka and a rose lip"
                  fill
                  sizes="(max-width: 900px) 100vw, 40vw"
                />
              </div>
              <div className="visit-body">
                <p className="kicker">The studio</p>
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
            <a href="#atelier">Atelier</a>
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#visit">Visit</a>
          </nav>
        </div>
        <p className="watermark">{studio.name}</p>
        <p className="legal">© 2026 {studio.name} by {studio.owner}</p>
      </footer>
    </>
  );
}
