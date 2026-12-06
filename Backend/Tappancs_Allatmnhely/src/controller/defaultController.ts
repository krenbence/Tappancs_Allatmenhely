import type { Request,Response } from "express";

export const getDefault = (_req:Request,res:Response) : void => {
    res.send("A Tappancs állatmenhely szervere fut!");
    return;
};