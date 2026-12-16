import kutyaKep from "../../../images/kutya.png";
import { Link } from "react-router";

export function AllatLeadas() {
    return(
        <>
        <main className="leadas-oldal">
            <section className="leadas-hero">
            <div className="leadas-hero-szoveg">
                <p className="leadas-felirat">ÁllatLeadás</p>

                <h1>
                    Segítünk biztonságos új otthont találni
                </h1>

                <p>
                    Tudjuk, hogy nehéz döntés. Végigvezetünk a folyamaton,
                    és minden kérdésre válaszolunk.
                </p>

                <h2>
                    Minden állat megérdemel egy biztonságos,
                    szerető otthont. 
                    <br/>
                    Mi segítünk , hogy a hozzánk kerülő
                    <br/>
                    kedvencek a lehető legjobb gondoskodást kapják
                </h2>
            </div>
            <div className="leadas-kep">
                <img src={kutyaKep} alt="Otthonra váró kutya" />
            </div>

            <div className="leadas-feltetelek">
                <h2>
                    Első lépésként tekintse meg a leadás feltételeit
                </h2>

                <Link className="feltetelek-gomb" to="/allatleadasfeltetelei">
                    Állatleadás feltételei
                </Link>
                
                
                <p>Ha sűrgős segítségre van szüksége vegye fel velünk a kapcsolatot</p>

                
            </div>
            </section>
        </main>
        </>
    )
}