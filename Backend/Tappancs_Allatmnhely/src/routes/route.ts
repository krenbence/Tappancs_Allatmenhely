import {Router} from "express";
import { getDefault } from "../controller/defaultController.ts";

const router : Router = Router();

router.get('/',getDefault);

export default router;