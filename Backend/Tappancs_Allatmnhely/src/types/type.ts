import type { Response } from "express";
import type { IFelhasznalo, IAllat, IOltas, IFaj, IFajta, IAllatFajtai, IKerelmek, IVedelmek, IAllatApi } from "./interface.ts";
import { EStatusCode } from "./enum.ts";

//Felhasználóhoz type-ok
export type Bejelentkezes = Required<Pick<IFelhasznalo, "email" | "jelszo">>;
export type Regisztracio = Required<Omit<IFelhasznalo, "id" | "rang" | "regisztralt">>;
export type FelhApiRes = Required<Omit<IFelhasznalo, "jelszo">>;

//Allathoz type-ok
export type AllatFelvetele = Required<Omit<IAllatApi, "id">>;
export type OltasApi = Required<Omit<IOltas, "id">>;
export type FajtaApi = Required<Pick<IFajta, "fajta">>;

//Oltashoz type-ok
export type OltasFelvetele = Required<Omit<IOltas, "id">>;

//#region resonse type
//responseMap
const responseMap = new Map<number, (res: Response, uzenet?: string) => void>([
    [200, (res, uzenet) => res.status(200).json({ message: `${uzenet ?? 'OK'}` })],
    [201, (res, uzenet) => res.status(201).json({ message: `${uzenet ?? 'Created'}` })],
    [202, (res, uzenet) => res.status(202).json({ message: `${uzenet ?? 'Accepted'}` })],
    [204, (res) => res.status(204).send()],

    [304, (res) => res.status(304).send()],

    [400, (res, uzenet) => res.status(400).json({ message: `${uzenet ?? 'BadRequest'}` })],
    [401, (res, uzenet) => res.status(401).json({ message: `${uzenet ?? 'Unauthorized'}` })],
    [404, (res, uzenet) => res.status(404).json({ message: `${uzenet ?? 'NotFound'}` })],

    [500, (res, uzenet) => res.status(500).json({ message: `${uzenet ?? 'ServerError'}` })]
]);
// 
export function ResponseHandler(status: number, res: Response, uzenet?: any) {
    try {
        if (Object.values(EStatusCode).includes(status)) {
            if (!uzenet)
                responseMap.get(status)?.(res);
            else
                if (uzenet instanceof Error)
                    responseMap.get(status)?.(res, uzenet.message);
                else
                    responseMap.get(status)?.(res, uzenet);
        }
        else
            throw new Error();
    } catch (error) {
        res.status(status).json({ message: "Nem kezelt statuszkód!" });
    }
}

//#endregion
