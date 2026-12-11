import {Router} from "express";
import { deleteAllatTorlese, getEgyAllat, getOsszesAllat, patchAllatModositasa, postUjAllat } from "../controller/AllatHandler/allatController.ts";

const allatRouter : Router = Router();

allatRouter.get("/allatok",getOsszesAllat);
allatRouter.get("/allat/:id",getEgyAllat);

allatRouter.post("/allat",postUjAllat);

allatRouter.patch("/allat/:id",patchAllatModositasa);

allatRouter.delete("/allat/:id",deleteAllatTorlese);

export default allatRouter;