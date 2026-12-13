import express from "express";
import cors from "cors";
//routers
import router from "../routes/route.ts";
import allatRouter from "../routes/allatRoutes.ts";
import felhasznaloRouter from "../routes/felhasznaloRoutes.ts";
import oltasRouter from "../routes/oltasRoutes.ts";
import kerelemRouter from "../routes/kerelemRoutes.ts";
import vedelemRouter from "../routes/vedelemRoutes.ts";
import fajtaRouter from "../routes/fajtaRoutes.ts";

const app = express();

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cors({
    origin:"*",//majd: http://localhost:5173
    methods: "GET,PATCH,POST,DELETE"
}));

app.use(router);
app.use("/api",allatRouter);
app.use("/api",felhasznaloRouter);
app.use("/api",oltasRouter);
app.use("/api",kerelemRouter);
app.use("/api",vedelemRouter);
app.use("/api",fajtaRouter);

export default app;