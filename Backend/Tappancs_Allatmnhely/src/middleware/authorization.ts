import jwt from "jsonwebtoken";
import type { Response, NextFunction } from "express";
import type { AuthRequest, Token } from "../types/interface.ts";
import config from "../app/config.ts";
import { ResponseHandler } from "../utils/responder.ts";
import { ERang, EStatusCode } from "../types/enum.ts";

export const tokenEllenor = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        //ha a .env-ben a jwt ures
        if (!config.secret) {
            ResponseHandler(EStatusCode.ServerError, res, "Szerver konfigurációs hiba!");
            return;
        };
        //header ellenorzes
        const auth = req.headers.authorization;
        if (!auth || !auth.startsWith("Bearer ")) {
            ResponseHandler(EStatusCode.Unauthorized, res, "Nincs vagy érvénytelen formátumú token!");
            return;
        };
        //token kiszedese
        const token = auth.split(" ")[1]?.trim();
        if (!token) {
            ResponseHandler(EStatusCode.Unauthorized, res, "Nincs token!");
            return;
        };

        req.user = jwt.verify(token, config.secret) as Token;
    } catch (error) {
        console.log("Hiba a tokennel:", error);
        ResponseHandler(EStatusCode.Unauthorized, res, "Érvénytelen vagy lejárt token!");
        return;
    }
    next();
};

export const adminEllenor = (req: AuthRequest, res: Response, next: NextFunction) =>{
    try {
        const rang = req.user?.rang;
        if(!rang){
            ResponseHandler(EStatusCode.Unauthorized,res,"Érvénytelen token!");
            return;
        };
        if(rang !== ERang.Admin){
            ResponseHandler(EStatusCode.Forbidden,res,"Tiltott tevékenység!");
            return;
        };
    } catch (error) {
        console.log("Admin jog hiba:",error);
        ResponseHandler(EStatusCode.Forbidden,res,"Jogosultság hiba!");
        return;
    }
    next();
}