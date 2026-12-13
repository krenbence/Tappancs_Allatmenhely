import { EFaj } from "./enum.ts";
import type { IFelhasznalo, IAllat, IOltas, IFaj, IFajta, IAllatFajtai, IKerelmek, IVedelmek, IAllatRequest} from "./interface.ts";

//#region Felhasználóhoz type-ok
export type Bejelentkezes = Required<Pick<IFelhasznalo, "email" | "jelszo">>;

export type Regisztracio = Required<Omit<IFelhasznalo, "id" | "rang" | "regisztralt">>;

export type FelhApiRes = Required<Omit<IFelhasznalo, "jelszo">>;
//#endregion

//#region Allathoz type-ok
export type AllatFelvetele = Required<Omit<IAllatRequest, "id">>;

//api interfacehez
export type OltasApi = Required<Omit<IOltas, "id">>;

export type FajtaApi = Required<Pick<IFajta, "fajta">>;
//#endregion

//Oltashoz type-ok
export type OltasFelvetele = Required<Omit<IOltas, "id">>;

//Faj typemap
export const fajMap = new Map<number,EFaj>([
    [1, EFaj.Kutya],
    [2, EFaj.Macska],
    [3, EFaj.Nyul],
    [4, EFaj.Tengerimalac]
]);
