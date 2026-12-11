import {Router} from "express";
import { deleteOltasTorlese, getEgyOltas, getOsszesOltas, patchOltasModositasa, postUjOltas } from "../controller/OltasHandler/oltasController.ts";

const oltasRouter : Router = Router();

oltasRouter.get("/oltasok",getOsszesOltas);//latogato jog
oltasRouter.get("/oltas/:id",getEgyOltas);//latogato jog

oltasRouter.post("/oltas",postUjOltas);//admin jog

oltasRouter.patch("/oltas/:id",patchOltasModositasa);//admin jog

oltasRouter.delete("/oltas/:id",deleteOltasTorlese);//admin jog

export default oltasRouter;