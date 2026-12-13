import { EStatusz,EFaj,EIvar,EKerelem,EMeret,ERang } from "./enum.ts";
import type { FajtaApi, FelhApiRes, OltasApi} from "./type.ts";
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

//#region respondok:
export interface IAllatResponse extends IAllat{
    faj:EFaj,
    oltasok:OltasApi[],
    fajtak:FajtaApi[]
}

export interface IAllatRequest extends IAllat{
    faj:EFaj,
    oltasok:number[],//frontend dropdown get routeval
    fajtak:number[]//frontend dropdown get routeval
}
//#endregion

//#region requestek:
export interface Token extends JwtPayload{
    rang:ERang
}

export interface AuthRequest extends Request{
    user?: Token;
}
//#endregion