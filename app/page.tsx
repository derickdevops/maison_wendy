import Image from "next/image";
import {
  ArrowUp,
  Clock3,
  MapPin,
  Phone,
  Mail,
  Sprout,
  Wine,
  Flame,
  Utensils,
} from "lucide-react";
import { Navigation } from "@/components/navigation";
import { RestaurantMenu } from "@/components/menu";
import { ReservationForm } from "@/components/reservation-form";
import { Reveal } from "@/components/reveal";
import { restaurant } from "@/data/restaurant";
import { restaurantToday } from "@/lib/reservation";

// Keep the reservation date current, including when the server runs across midnight.
export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <>
      <Navigation />
      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <Image
            className="hero-image"
            src="/images/fire-grill.jpg"
            alt="Grilled skewers and vegetables served on a sharing platter"
            fill
            priority
            sizes="100vw"
            quality={90}
          />
          <div className="hero-shade" />
          <div className="hero-copy container">
            <Reveal>
              <p className="eyebrow light">
                Seasonal plates. A generous table.
              </p>
              <h1 id="hero-title">
                Maison
                <br />
                <em>Wendy</em>
              </h1>
              <p className="hero-line">
                Good food.
                <br />
                Unhurried moments.
              </p>
              <p className="hero-description">
                For long lunches, shared plates, and evenings
                <br className="desktop-only" /> that deserve a little more time.
              </p>
              <div className="hero-actions">
                <a className="button light-button" href="#menu">
                  Discover the menu
                </a>
                <a className="underlined light" href="#reserve">
                  Find your table
                </a>
              </div>
            </Reveal>
          </div>
          <div className="hero-footer container">
            <span>MEDITERRANEAN SPIRIT. A WARM WELCOME.</span>
            <a href="#menu">Come hungry. Stay a while.</a>
          </div>
        </section>

        <div className="welcome-strip">
          <div className="container">
            <span>
              <Flame size={18} strokeWidth={1.5} /> From the fire
            </span>
            <span>
              <Sprout size={18} strokeWidth={1.5} /> From the season
            </span>
            <span>
              <Wine size={18} strokeWidth={1.5} /> Made for sharing
            </span>
          </div>
        </div>

        <section
          className="section menu-section container"
          id="menu"
          aria-labelledby="menu-title"
        >
          <Reveal className="section-heading">
            <div>
              <p className="eyebrow">A little of what we love</p>
              <h2 id="menu-title">
                Something for
                <br />
                <em>every appetite.</em>
              </h2>
            </div>
            <p>
              Bright ingredients. A touch of the fire.
              <br />
              Good things, made to be shared.
            </p>
          </Reveal>
          <RestaurantMenu />
        </section>

        <section
          className="story-section"
          id="story"
          aria-labelledby="story-title"
        >
          <div className="story-image">
            <Image
              src="/images/dining.jpg"
              alt="A welcoming restaurant dining room set for an evening meal"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
            />
          </div>
          <Reveal className="story-copy">
            <p className="eyebrow">More than a meal</p>
            <h2 id="story-title">
              Pull up
              <br />
              <em>a chair.</em>
            </h2>
            <p className="story-lead">
              There is always room
              <br />
              for a good conversation.
            </p>
            <p>{restaurant.story}</p>
            <a href="#reserve" className="underlined">
              Make an evening of it
            </a>
          </Reveal>
        </section>

        <section className="sharing-band">
          <div className="container">
            <Sprout size={35} strokeWidth={1} />
            <p>
              Some of the best moments
              <br />
              happen <em>around a table.</em>
            </p>
            <span>LET&apos;S MAKE ROOM FOR YOURS.</span>
          </div>
        </section>

        <section
          id="reserve"
          className="section container reserve-section"
          aria-labelledby="reserve-title"
        >
          <Reveal className="reserve-copy">
            <p className="eyebrow">Your seat at the table</p>
            <h2 id="reserve-title">
              A little occasion.
              <br />
              <em>A lovely table.</em>
            </h2>
            <p>
              A catch-up, a celebration, or simply
              <br />
              an evening well spent.
            </p>
            <div className="reservation-notes">
              <p>
                <Utensils size={19} strokeWidth={1.4} />
                Tables for 1 to 8 guests
              </p>
              <p>
                <Clock3 size={19} strokeWidth={1.4} />
                Lunch and dinner, Tuesday to Sunday
              </p>
            </div>
            <span className="small-note">
              For larger gatherings, contact details will be added when the
              restaurant opens.
            </span>
          </Reveal>
          <Reveal>
            <ReservationForm today={restaurantToday()} />
          </Reveal>
        </section>

        <section
          id="visit"
          className="visit-section section"
          aria-labelledby="visit-title"
        >
          <div className="container">
            <Reveal className="section-heading">
              <div>
                <p className="eyebrow">We&apos;ll keep a place for you</p>
                <h2 id="visit-title">
                  Find us.
                  <br />
                  <em>Stay a little.</em>
                </h2>
              </div>
              <p>
                Come for the food.
                <br />
                Make time for the company.
              </p>
            </Reveal>
            <div className="visit-grid">
              <div>
                <h3>
                  <MapPin size={21} strokeWidth={1.4} />
                  The address
                </h3>
                <p>
                  {restaurant.address || "Our address will be announced here."}
                </p>
                {restaurant.mapUrl && (
                  <a
                    className="underlined"
                    href={restaurant.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get directions
                  </a>
                )}
              </div>
              <div>
                <h3>
                  <Clock3 size={21} strokeWidth={1.4} />
                  At your leisure
                </h3>
                {restaurant.hours.map((hours) => (
                  <div className="hours-row" key={hours.days}>
                    <strong>{hours.days}</strong>
                    <span>
                      {hours.lunch}
                      {hours.dinner !== "Closed" && <> / {hours.dinner}</>}
                    </span>
                  </div>
                ))}
                <span className="small-note">
                  Proposed service hours for this restaurant concept.
                </span>
              </div>
              <div>
                <h3>
                  <Mail size={21} strokeWidth={1.4} />
                  Say hello
                </h3>
                {restaurant.email ? (
                  <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
                ) : (
                  <p>Contact details coming soon.</p>
                )}
                {restaurant.phone && (
                  <a href={`tel:${restaurant.phone.replace(/\s/g, "")}`}>
                    <Phone size={16} />
                    {restaurant.phone}
                  </a>
                )}
                <a href="#reserve" className="underlined">
                  Request a table
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-main">
            <a href="#home" className="brand">
              <Sprout size={30} strokeWidth={1.2} />
              <span>
                maison <em>wendy</em>
                <small>THE PLEASURE OF GATHERING</small>
              </span>
            </a>
            <nav aria-label="Footer navigation">
              <a href="#menu">The menu</a>
              <a href="#story">Our table</a>
              <a href="#reserve">Reservations</a>
              <a href="#visit">Visit us</a>
              {restaurant.instagram && (
                <a
                  href={restaurant.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              )}
            </nav>
            <a
              className="icon-button back-top"
              href="#home"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp size={20} />
            </a>
          </div>
          <div className="footer-bottom">
            <span>&copy; {new Date().getFullYear()} Maison Wendy</span>
            <span>
              A fictional restaurant concept. Sample menu, prices, and hours.
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
