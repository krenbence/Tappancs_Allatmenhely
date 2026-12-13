import { Link } from "react-router";
import { Footer } from "./Footer";
import "../css/Kapcsolat.css";

export function Kapcsolat() {
  return (
    <>
      <main className="kapcsolat-oldal">
        <header className="kapcsolat-fejlec">
          <h1>Elérhetőségeink</h1>
          <p>
            Kérdésed van az örökbefogadásról, az állatleadásról vagy az
            önkéntességről? Írj nekünk.
          </p>
        </header>

        <section className="kapcsolat-tartalom">
          <div className="kapcsolat-adatok">
            <div className="kapcsolat-adatcsoport">
              <h2>Nyitvatartás</h2>
              <p>Hétfő-Péntek · 8:00-17:00</p>
              <p>Szombat-Vasárnap · 12:00-16:00</p>
            </div>

            <div className="kapcsolat-adatcsoport">
              <h2>Cím</h2>
              <p>Budapest, Váci út 21, 1134</p>
            </div>

            <div className="kapcsolat-adatcsoport">
              <h2>Email cím</h2>
              <p>Tappancs@Allatmenhely.com</p>
            </div>

            <div className="kapcsolat-adatcsoport">
              <h2>Telefonszám</h2>
              <a href="tel:+36701234567">+36 70 123 4567</a>
            </div>
          </div>
        </section>

        <div className="kapcsolat-terkep">
          <iframe
            title="Tappancs Állatmenhely térképe – Budapest, Váci út 21."
            src="https://maps.google.com/maps?q=Budapest%2C%20V%C3%A1ci%20%C3%BAt%2021&t=&z=15&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="kapcsolat-terkep-link">
          <Link
            to="https://www.google.com/maps/search/?api=1&query=Budapest%2C%20V%C3%A1ci%20%C3%BAt%2021"
            target="_blank"
            rel="noreferrer"
          >
            Útvonal megnyitása a Google Térképen →
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
