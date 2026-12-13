import type { Request,Response } from "express";
import { AllatManager } from "./allatManager.ts";
import type { IAllatRequest } from "../../types/interface.ts";
import { ResponseHandler } from "../../utils/responder.ts";
import { EStatusCode } from "../../types/enum.ts";

export const getOsszesAllat = async(req:Request, res:Response) : Promise<void> => {
    try {
        
    } catch (error) {
        
    }
}

export const getEgyAllat = async(req:Request, res:Response) : Promise<void> => {
    try {
        
    } catch (error) {
        
    }
}

export const postUjAllat = async(req:Request, res:Response) : Promise<void> => {
    /*try {
        const allatManager : AllatManager = new AllatManager();
        const id = await allatManager.UjAllat(req.body);
        if(id===EStatusCode.ServerError){
            ResponseHandler(EStatusCode.ServerError,res);
            return;
        }
        res.status(201).json({id});
        return;
    } catch (error) {
        ResponseHandler(EStatusCode.ServerError,res);
        return;
    }*/
}

export const patchAllatModositasa = async(req:Request, res:Response) : Promise<void> => {
    try {
        
    } catch (error) {
        
    }
}

export const deleteAllatTorlese = async(req:Request, res:Response) : Promise<void> => {
    try {
        
    } catch (error) {
        
    }
}