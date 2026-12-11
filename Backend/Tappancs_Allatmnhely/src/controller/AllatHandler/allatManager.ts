import config from "../../app/config.ts";
import type { ResultSetHeader } from "mysql2/promise";
import mysql from "mysql2/promise";
import type { IAllat, IAllatApi, IAllatFajtai, IOltas, IVedelmek, IFajta} from "../../types/interface.ts";
import { type OltasApi, type FajtaApi, fajMap } from "../../types/type.ts";
import { EStatusCode, type EFaj } from "../../types/enum.ts";


export class AllatManager {
    /*
    public async OsszesAllat(id: number) : Promise<EStatusCode | IAllatApi[]> {
        const osszesAllat: IAllatApi[] = [];
        try {
            const kapcs = await mysql.createConnection(config.database);
            for (let i = 0; i < 20; i++) {
                const [allatRow] = await kapcs.execute("SELECT * FROM Allat WHERE Allat.id = ?;", [id + i]) as unknown as [IAllat];
                const allatId = allatRow.id;

                //Az allat oltasainak lekerdezese
                const [vedelemRows] = await kapcs.execute("SELECT * FROM Vedelmek WHERE Vedelmek.allatId = ?;", [allatId]) as unknown as [IVedelmek[]];
                let oltasok: OltasApi[] = [];
                vedelemRows.forEach(async (vedelem) => {
                    const [oltasRow] = await kapcs.execute("SELECT Oltas.nev AS nev, Oltas.leiras AS leiras FROM Oltas WHERE Oltas.id = ?;", [vedelem.oltasId]) as unknown as [OltasApi];
                    oltasok.push(oltasRow);
                });

                const [allatFajtaiRows] = await kapcs.execute("SELECT * FROM AllatFajtai WHERE AllatFajtai.allatId = ?;", [allatId]) as unknown as [IAllatFajtai[]];
                let fajtak: IFajta[] = [];
                allatFajtaiRows.forEach(async(allatFajtai)=>{
                    const [fajtaRow] = await kapcs.execute("SELECT * FROM Fajta WHERE Fajta.id = ?;",[allatFajtai.fajtaId]) as unknown as [IFajta];
                    fajtak.push(fajtaRow);
                });

                const faj = fajtak[0]?.fajId as number;
                const obj:IAllatApi={...allatRow,oltasok,fajtak,faj:fajMap.get(faj) as EFaj}
                osszesAllat.push(obj);
            }
            await kapcs.end();
            if(osszesAllat.length==0)
                return EStatusCode.NotFound;
            return osszesAllat;
        } catch (error) {
            console.log("OsszesAllatHiba:",error);
            return EStatusCode.ServerError;
        }
    }*/
}