import { EStatusz,EFaj,EIvar,EKerelem,EMeret,ERang } from "./Enums.ts";

//fő táblák:
export interface IAllat {
    id: number | null;
    nev: string; 
    tatusz: EStatusz;
    ivar: EIvar;
    meret: EMeret;
    szuletett: Date;
    leiras: string;
    kep: string;
    ivartalanitva: boolean;
    chip: number;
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

export interface IVedelem {
    id:number | null;
    allatId:number;
    oltasId:number;
};

export interface IAllatEsFaja{
    id:number | null;
    allatId:number;
    fajtaId:number;
};