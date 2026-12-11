import jwt from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";
import type { AuthRequest } from "../types/interface.ts";
import config from "../app/config.ts";
import { ResponseHandler } from "../types/type.ts";
import { EStatusCode } from "../types/enum.ts";

export const tokenEllenor = (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
        if (!config.secret) {
            ResponseHandler(EStatusCode.ServerError, res, "Szerver konfigurációs hiba!");
            return;
        }

        const token = req.get("token")?.trim();
        if (!token) {
            ResponseHandler(EStatusCode.Unauthorized, res, "Nincs token!");
            return;
        }

        req.user = jwt.verify(token, config.secret);
    } catch (error) {
        console.log("Hiba a tokennel:", error);
        ResponseHandler(EStatusCode.Unauthorized, res, "Érvénytelen vagy lejárt token!");
        return;
    }
    next();
};