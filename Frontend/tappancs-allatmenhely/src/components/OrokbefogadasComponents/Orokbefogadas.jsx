import "../../css/Fooldal.css";
import "../../css/Orokbefogadas.css";
import { Footer } from "../Footer";
import { Szuro } from "./Szuro";
import { OrokbefogadhatoAllatok } from "./OrokbefogadhatoAllatok";
import { allatok } from "../../data/Allatok";

export function Orokbefogadas() {
  return (
    <>
      <main className="orokbefogadas-oldal">
        <section className="orok-hero">
          <div className="orok-hero-szoveg">
            <p className="orok-felirat">Örökbefogadás</p>

            <h1>
              Egy társ,
              <br />
              aki hazatalál.
            </h1>

            <p>
              Ismerd meg azokat a kutyákat, akik szerető otthonra várnak.
              Találd meg azt a társat, aki hozzád illik.
            </p>

            <button className="feltetelek-gomb" type="button">
              Örökbefogadás feltételei
            </button>
          </div>

          <div className="allat-szam-kartya">
            <strong>{allatok.length}</strong>
            <span>gazdira váró állat</span>
          </div>
        </section>

        <Szuro />
        <OrokbefogadhatoAllatok />
      </main>

      <Footer />
    </>
  );
}