import { allatok } from "../../data/Allatok";
import { AllatKartya } from "./AllatKartya";

export function OrokbefogadhatoAllatok() {
  return (
    <section className="orok-allatok">
      <div className="allatok-fejlec">
        <div>
          <h2>Gazdira váró állataink</h2>
          <p>Kutyák keresnek szerető otthont.</p>
        </div>

        <p className="allat-darabszam">
          {allatok.length} állat várja, hogy megismerd
        </p>

        <span className="rendezes">Rendezés: Legújabbak ▾</span>
      </div>

      <div className="allat-racs">
        {allatok.map((allat) => (
          <AllatKartya key={allat.id} allat={allat} />
        ))}
      </div>
    </section>
  );
}