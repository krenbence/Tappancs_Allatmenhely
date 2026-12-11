import {Router} from "express";
import { deleteOltasTorlese, getEgyOltas, getOsszesOltas, patchOltasModositasa, postUjOltas } from "../controller/OltasHandler/oltasController.ts";

const oltasRouter : Router = Router();

oltasRouter.get("/oltasok",getOsszesOltas);
oltasRouter.get("/oltas/:id",getEgyOltas);

oltasRouter.post("/oltas",postUjOltas);

oltasRouter.patch("/oltas/:id",patchOltasModositasa);

oltasRouter.delete("/oltas/:id",deleteOltasTorlese);

export default oltasRouter;