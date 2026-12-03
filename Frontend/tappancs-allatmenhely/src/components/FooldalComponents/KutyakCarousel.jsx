import { useRef } from "react";
import { kiemeltKutyak } from "../../data/kiemeltKutyak";
import { KutyaKartya } from "./KutyaKartya";

export function KutyakCarousel() {
  const listaRef = useRef(null);

  function lapoz(irany) {
    const lista = listaRef.current;
    const kartya = lista?.querySelector(".kutya-kartya");

    if (!lista || !kartya) return;

    const tavolsag =
      Number.parseFloat(getComputedStyle(lista).columnGap) || 0;

    lista.scrollBy({
      left: irany * (kartya.offsetWidth + tavolsag),
      behavior: "smooth",
    });
  }

  return (
    <section className="kiemelt-kutyak" id="orokbefogadas">
      <div className="kiemelt-fejlec">
        <div>
          <p className="hero-felirat">Ismerd meg őket</p>
          <h2>Gazdira váró társaink</h2>
        </div>

        <div className="lapozo-gombok">
          <button
            type="button"
            aria-label="Előző kutya"
            onClick={() => lapoz(-1)}
          >
            ←
          </button>

          <button
            type="button"
            aria-label="Következő kutya"
            onClick={() => lapoz(1)}
          >
            →
          </button>
        </div>
      </div>

      <div className="kutya-lista" ref={listaRef}>
        {kiemeltKutyak.map((kutya) => (
          <KutyaKartya key={kutya.id} kutya={kutya} />
        ))}
      </div>
    </section>
  );
}