import kutyaKep from "../../../images/kutya.png";
import { Link } from "react-router";

export function Hero() {
  return (
    <section className="hero">
      <div className="hero-szoveg">
        <p className="hero-felirat">Egy új barátság kezdete</p>

        <h1>
          Találd meg
          <br />
          az új társad.
        </h1>

        <p className="hero-leiras">
          Gazdira váró kutyusok keresnek szerető otthont.
          Lehet, hogy éppen te vagy az?
        </p>

        <Link className="gomb gomb-zold" to="/orokbefogadas" onClick={() => setMenuOpen(false)}>
            Ismerd meg őket
        </Link>
      </div>

      <div className="hero-kep">
        <img src={kutyaKep} alt="Gazdira váró kutya" />
      </div>
    </section>
  );
}