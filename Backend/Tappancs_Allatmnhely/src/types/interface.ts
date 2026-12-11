import { EStatusz,EFaj,EIvar,EKerelem,EMeret,ERang } from "./enum.ts";
import type { FajtaApi, OltasApi} from "./type.ts";
import type { Request } from "express";
import type { JwtPayload } from "jsonwebtoken";

//#region SQL illesztés
//fő táblák:
export interface IAllat {
    id: number | null;
    nev: string; 
    statusz: EStatusz;
    ivar: EIvar;
    meret: EMeret;
    szuletett: Date;
    leiras: string;
    kep: string | null;
    ivartalanitva: boolean;
    chip: string | null;
};

export interface IFelhasznalo {
    id:number | null;
    rang: ERang;
    vezeteknev:string;
    keresztnev:string;
    email:string;
    telefonszam:string;
    szuletett:Date;
    regisztralt:Date;
    jelszo:string;
};

export interface IOltas {
    id:number | null;
    nev:string;
    leiras:string;
};

export interface IFaj {
    id:number | null;
    faj:string;
};

export interface IFajta {
    id:number | null;
    fajId:number;
    fajta:string;
};

//seged tablak:
export interface IKerelmek {
    id:number | null;
    felhasznaloId:number;
    allatId:number;
    kerelemTipusa:EKerelem;
};

export interface IVedelmek {
    id:number | null;
    allatId:number;
    oltasId:number;
};

export interface IAllatFajtai{
    id:number | null;
    allatId:number;
    fajtaId:number;
};
//#endregion

//#region api respond combináció
export interface IAllatApi extends IAllat{
    faj:EFaj,
    oltas:OltasApi[],
    fajta:FajtaApi[]
}
//#endregion

//#region request kibovites
export interface AuthRequest extends Request{
    user?: string | JwtPayload;
}
//#endregion