import { Link, useParams } from "react-router";
import { allatok } from "../../data/Allatok";
import "../../css/AllatAdatlapja.css";

function IgenNem({ ertek }) {
  return ertek ? "Igen" : "Nem";
}

export function AllatAdatlapja() {
  const { id } = useParams();
  const allat = allatok.find((elem) => elem.id === Number(id));

  if (!allat) {
    return (
      <main className="adatlap-hiba">
        <h1>Az állatot nem találtuk</h1>
        <p>
          Lehet, hogy az adatlap címe hibás, vagy az állat már nem gazdikereső.
        </p>
        <Link to="/orokbefogadas">Vissza az örökbefogadható állatokhoz</Link>
      </main>
    );
  }

  const fontosAdatok = [
    { cimke: "Faj", ertek: allat.faj },
    { cimke: "Fajta", ertek: allat.fajta },
    { cimke: "Nem", ertek: allat.nem },
    { cimke: "Életkor", ertek: `${allat.kor} év` },
    { cimke: "Méret", ertek: allat.meret },
    { cimke: "Ivartalanítva", ertek: <IgenNem ertek={allat.ivartalanitva} /> },
    { cimke: "Chip", ertek: <IgenNem ertek={allat.chip} /> },
  ];

  return (
    <main className="adatlap">
      <section className="adatlap-hero">
        <div className="adatlap-kep">
          <img src={allat.image} alt={`${allat.nev}, kutya`} />
          <span>{allat.faj} kép</span>
        </div>

        <div className="adatlap-bemutato">
          <Link className="adatlap-vissza" to="/orokbefogadas">
            ← Vissza az állatokhoz
          </Link>

          <span className="adatlap-statusz">{allat.statusz}</span>
          <h1>{allat.nev}</h1>
          <p className="adatlap-leiras">{allat.leiras}</p>

          <div className="adatlap-akciok">
            <Link className="adatlap-gomb" to={`/orokbefogadas/${allat.id}`}>
              Örökbefogadom
            </Link>
            <a className="adatlap-oltas-link" href="#egeszseg">
              Oltások és egészségügyi adatok <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="adatlap-adatok" aria-labelledby="fontos-adatok-cim">
        <h2 id="fontos-adatok-cim">Az összes fontos adat</h2>

        <dl className="adatlap-adatlista">
          {fontosAdatok.map(({ cimke, ertek }) => (
            <div className="adatlap-adat" key={cimke}>
              <dt>{cimke}</dt>
              <dd>{ertek}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="adatlap-egeszseg" id="egeszseg">
        <h2>Oltások és egészségügyi adatok</h2>

        {allat.oltasok?.length ? (
          <ul>
            {allat.oltasok.map((oltas) => (
              <li key={`${oltas.nev}-${oltas.datum}`}>
                <span>{oltas.nev}</span>
                <time>{oltas.datum}</time>
              </li>
            ))}
          </ul>
        ) : (
          <p>Az oltási adatok hamarosan elérhetők.</p>
        )}
      </section>
    </main>
  );
}
