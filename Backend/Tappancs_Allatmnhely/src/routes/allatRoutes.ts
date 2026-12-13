import {Router} from "express";
import { deleteAllatTorlese, getEgyAllat, getOsszesAllat, patchAllatModositasa, postUjAllat } from "../controller/AllatHandler/allatController.ts";
import { adminEllenor, tokenEllenor } from "../middleware/authorization.ts";


const allatRouter : Router = Router();

allatRouter.get("/allatok",getOsszesAllat);//latogato jog
allatRouter.get("/allat/:id",getEgyAllat);//latogato jog

allatRouter.post("/allat",postUjAllat);//Felhasználó jog varolistara kerul

allatRouter.patch("/allat/:id",tokenEllenor,adminEllenor,patchAllatModositasa);//admin jog

allatRouter.delete("/allat/:id",tokenEllenor,adminEllenor,deleteAllatTorlese);//admin jog

export default allatRouter;