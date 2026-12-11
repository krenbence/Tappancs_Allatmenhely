import {Router} from "express";
import { deleteFelhasznaloTorlese, getEgyFelhasznalo, getOsszesFelhasznalo, patchFelhasznaloModositasa, postBejelentkezes, postRegisztracio } from "../controller/FelhasznaloHandler/felhasznaloController.ts";

const felhasznaloRouter : Router = Router();

felhasznaloRouter.get("/felhasznalok",getOsszesFelhasznalo);
felhasznaloRouter.get("/felhasznalo/:id",getEgyFelhasznalo);

felhasznaloRouter.post("/felhasznalo/regisztracio",postRegisztracio);
felhasznaloRouter.post("/felhasznalo/bejelentkezes",postBejelentkezes);

felhasznaloRouter.patch("/felhasznalo/:id",patchFelhasznaloModositasa);

felhasznaloRouter.delete("/felhasznalo/:id",deleteFelhasznaloTorlese);

export default felhasznaloRouter;