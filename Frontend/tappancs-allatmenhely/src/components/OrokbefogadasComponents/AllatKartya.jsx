import kutyaKep from "../../../images/kutya.png";
import { Link } from "react-router";

export function AllatKartya({ allat }) {
  return (
    <Link className="orok-allat-kartya-link" to={`/allatok/${allat.id}`}>
      <article className="orok-allat-kartya">
        <div className="allat-kep-resz">
          <img
            src={allat.image || kutyaKep}
            alt={`${allat.nev}, gazdira váró kutya`}
          />
        </div>

        <div className="allat-kartya-szoveg">
          <h3>{allat.nev}</h3>
          <p className="allat-meta">
            {allat.faj} · {allat.meret} · {allat.kor} éves
          </p>
          <p className="allat-leiras">{allat.leiras}</p>
        </div>
      </article>
    </Link>
  );
}
