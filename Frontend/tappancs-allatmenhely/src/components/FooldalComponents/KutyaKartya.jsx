import kutyaKep from "../../../images/kutya.png";

export function KutyaKartya({ kutya }) {
  return (
    <article className="kutya-kartya">
      <img
        className="kutya-kartya-kep"
        src={kutyaKep}
        alt={`${kutya.nev}, gazdira váró kutya`}
      />

      <div className="kutya-kartya-tartalom">
        <h3>{kutya.nev}</h3>
        <p>{kutya.leiras}</p>
      </div>
    </article>
  );
}