import { allatok } from "../../data/Allatok";
import { AllatKartya } from "./AllatKartya";

export function OrokbefogadhatoAllatok() {
  return (
    <section className="orok-allatok">
      <div className="allatok-fejlec">
        <div>
          <h2>Gazdira váró állataink</h2>
        </div>
      </div>

      <div className="allat-racs">
        {allatok.map((allat) => (
          <AllatKartya key={allat.id} allat={allat} />
        ))}
      </div>
    </section>
  );
}