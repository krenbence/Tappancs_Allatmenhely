import {Router} from "express";
import { deleteOsszesKerelemPerAllat, deleteOsszesKerelemPerFelhasznalo, getEgyFelhasznaloOsszesKerelme, getEgyFelhasznaloOsszesLeadasKerelme, getEgyFelhasznaloOsszesOrokbefogadasKerelme, getOsszesKerelem, getOsszesLeadas, getOsszesOrokbefogadas, postUjKerelem } from "../controller/KerelemHandler/kerelemController.ts";

const kerelemRouter : Router = Router();

kerelemRouter.get("/kerelmek",getOsszesKerelem);//admin jog
kerelemRouter.get("/kerelmek/orokbefogadas",getOsszesOrokbefogadas);
kerelemRouter.get("/kerelmek/leadas",getOsszesLeadas);

kerelemRouter.get("/kerelmek/felhasznalo/:id",getEgyFelhasznaloOsszesKerelme);//felhasznalo jog
kerelemRouter.get("/kerelmek/orokbefogadas/felhasznalo/:id",getEgyFelhasznaloOsszesOrokbefogadasKerelme);
kerelemRouter.get("/kerelmek/leadas/felhasznalo/:id",getEgyFelhasznaloOsszesLeadasKerelme);

kerelemRouter.post("/kerelem",postUjKerelem);//felhasznalo jog

kerelemRouter.delete("/kerelmek/allat/:id",deleteOsszesKerelemPerAllat);//admin jog
kerelemRouter.delete("/kerelmek/felhasznalo/:id",deleteOsszesKerelemPerFelhasznalo);//felhasznalo jog

export default kerelemRouter;