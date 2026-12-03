import { useState } from "react";
import RangeSliderModule from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";

export function Szuro() {
  const [korTartomany, setKorTartomany] = useState([0, 15]);
  const [korMinimum, korMaximum] = korTartomany;
  const RangeSlider = RangeSliderModule.default ?? RangeSliderModule;

  return (
    <section className="orok-szuro">
      <h2>Szűrés</h2>

      <div className="szuro-racs">
        <label>
          Faj
          <select defaultValue="mind">
            <option value="mind">Minden faj</option>
            <option value="kutya">Kutya</option>
            <option value="macska">Macska</option>
          </select>
        </label>

        <label>
          Fajta
          <select defaultValue="barmelyik">
            <option value="barmelyik">Bármelyik fajta</option>
            <option value="keverek">Keverék</option>
            <option value="labrador">Labrador</option>
          </select>
        </label>

        <label>
          Ivar
          <select defaultValue="mindegy">
            <option value="mindegy">Mindegy</option>
            <option value="him">Hím</option>
            <option value="nosteny">Nőstény</option>
          </select>
        </label>

        <div className="eletkor-szuro">
          <span>Életkor</span>
          <span className="eletkor-kijelzes">
            {korMinimum}–{korMaximum} év
          </span>

          

          <RangeSlider
            className="eletkor-range"
            min={0}
            max={15}
            step={1}
            value={korTartomany}
            onInput={setKorTartomany}
            rangeSlideDisabled
            ariaLabel={["Minimum életkor", "Maximum életkor"]}
          />
        </div>

        <fieldset>
          <legend>Méret</legend>
          <label className="jelolo">
            <input type="checkbox" /> Kicsi
          </label>
          <label className="jelolo">
            <input type="checkbox" /> Közepes
          </label>
          <label className="jelolo">
            <input type="checkbox" /> Nagy
          </label>
        </fieldset>

        <fieldset>
          <legend>Egészségügyi adatok</legend>
          <label className="jelolo">
            <input type="checkbox" /> Ivartalanítva
          </label>
          <label className="jelolo">
            <input type="checkbox" /> Chipes
          </label>
        </fieldset>

        <div className="szuro-gomb-sor">
          <button className="szures-gomb" type="button">
            Szűrés
          </button>
        </div>
      </div>
    </section>
  );
}