import {Router} from "express";
import { deleteOsszesKerelemPerAllat, deleteOsszesKerelemPerFelhasznalo, getEgyFelhasznaloOsszesKerelme, getEgyFelhasznaloOsszesLeadasKerelme, getEgyFelhasznaloOsszesOrokbefogadasKerelme, getOsszesKerelem, getOsszesLeadas, getOsszesOrokbefogadas, postUjKerelem } from "../controller/KerelemHandler/kerelemController.ts";

const kerelemRouter : Router = Router();

kerelemRouter.get("/kerelmek",getOsszesKerelem);
kerelemRouter.get("/kerelmek/orokbefogadas",getOsszesOrokbefogadas);
kerelemRouter.get("/kerelmek/leadas",getOsszesLeadas);

kerelemRouter.get("/kerelmek/felhasznalo/:id",getEgyFelhasznaloOsszesKerelme);
kerelemRouter.get("/kerelmek/orokbefogadas/felhasznalo/:id",getEgyFelhasznaloOsszesOrokbefogadasKerelme);
kerelemRouter.get("/kerelmek/leadas/felhasznalo/:id",getEgyFelhasznaloOsszesLeadasKerelme);

kerelemRouter.post("/kerelem",postUjKerelem);

kerelemRouter.delete("/kerelmek/allat/:id",deleteOsszesKerelemPerAllat);
kerelemRouter.delete("/kerelmek/felhasznalo/:id",deleteOsszesKerelemPerFelhasznalo);

export default kerelemRouter;