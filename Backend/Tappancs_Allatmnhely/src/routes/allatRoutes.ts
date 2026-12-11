import {Router} from "express";
import { deleteAllatTorlese, getEgyAllat, getOsszesAllat, patchAllatModositasa, postUjAllat } from "../controller/AllatHandler/allatController.ts";


const allatRouter : Router = Router();

allatRouter.get("/allatok",getOsszesAllat);//latogato jog
allatRouter.get("/allat/:id",getEgyAllat);//latogato jog

allatRouter.post("/allat",postUjAllat);//Felhasználó jog varolistara kerul

allatRouter.patch("/allat/:id",patchAllatModositasa);//admin jog

allatRouter.delete("/allat/:id",deleteAllatTorlese);//admin jog

export default allatRouter;