import {Router} from "express";
import { deleteOsszesVedelemPerAllat, getEgyAllatOsszesVedelme, getOsszesVedelem, postUjVedelem } from "../controller/VedelemHandler/vedelemController.ts";

const vedelemRouter : Router = Router();

vedelemRouter.get("/vedelmek",getOsszesVedelem);
vedelemRouter.get("/vedelem/allat/:id",getEgyAllatOsszesVedelme);

vedelemRouter.post("/vedelem",postUjVedelem);

vedelemRouter.delete("/vedelem/allat/:id",deleteOsszesVedelemPerAllat);

export default vedelemRouter;