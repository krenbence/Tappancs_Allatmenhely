import {Router} from "express";
import { deleteFelhasznaloTorlese, getEgyFelhasznalo, getOsszesFelhasznalo, patchFelhasznaloModositasa, postBejelentkezes, postRegisztracio } from "../controller/FelhasznaloHandler/felhasznaloController.ts";

const felhasznaloRouter : Router = Router();

felhasznaloRouter.get("/felhasznalok",getOsszesFelhasznalo);//admin jog
felhasznaloRouter.get("/felhasznalo/:id",getEgyFelhasznalo);//felhasznalo jog

felhasznaloRouter.post("/felhasznalo/regisztracio",postRegisztracio);//latogato jog
felhasznaloRouter.post("/felhasznalo/bejelentkezes",postBejelentkezes);//felhasznalo jog

felhasznaloRouter.patch("/felhasznalo/:id",patchFelhasznaloModositasa);//felhasznalo jog

felhasznaloRouter.delete("/felhasznalo/:id",deleteFelhasznaloTorlese);//felhasznalo jog

export default felhasznaloRouter;