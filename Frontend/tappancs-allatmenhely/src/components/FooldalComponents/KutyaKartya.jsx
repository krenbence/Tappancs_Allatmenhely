import { Link } from "react-router";
import kutyaKep from "../../../images/kutya.png";

export function KutyaKartya({ kutya }) {
  return (
    <Link
      className="kutya-kartya-link"
      to={`/allatok/${kutya.id}`}
      aria-label={`${kutya.nev} adatlapja`}
    >
      <article className="kutya-kartya">
        <img
          className="kutya-kartya-kep"
          src={kutya.image || kutyaKep}
          alt={`${kutya.nev}, gazdira váró kutya`}
        />

        <div className="kutya-kartya-tartalom">
          <h3>{kutya.nev}</h3>
          <p>{kutya.leiras}</p>
          <span className="kutya-adatlap-link">Megnézem az adatlapját →</span>
        </div>
      </article>
    </Link>
  );
}
