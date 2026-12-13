import {Router} from "express";
import { getOsszesFajta } from "../controller/FajtaHandler/fajtaController.ts";

const fajtaRouter : Router = Router();

fajtaRouter.get("/fajtak",getOsszesFajta);

export default fajtaRouter;