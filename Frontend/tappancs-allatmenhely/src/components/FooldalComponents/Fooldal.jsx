import "../../css/Fooldal.css";
import { Hero } from "./Hero";
import { KutyakCarousel } from "./KutyakCarousel";
import { Footer } from "../Footer";

export function Fooldal() {
  return (
    <>
      <main>
        <Hero />
        <KutyakCarousel />
      </main>

      <Footer />
    </>
  );
}