import kutyaKep from "../../../images/kutya.png";

export function AllatKartya({ allat }) {
  return (
    <article className="orok-allat-kartya">
      <div className="allat-kep-resz">
        <img src={kutyaKep} alt={`${allat.nev}, gazdira váró kutya`} />
        <span>GAZDIT KERES / {String(allat.id).padStart(2, "0")}</span>
      </div>

      <div className="allat-kartya-szoveg">
        <h3>{allat.nev}</h3>
        <p className="allat-meta">
          Kutya · {allat.meret} · {allat.kor} éves
        </p>
        <p className="allat-leiras">{allat.leiras}</p>
      </div>
    </article>
  );
}