import type { Response } from "express"

export const responseHandler = new Map<number, (res: Response) => void>([
    [200, (res) => res.status(200).json({ message: "Success" })],
    [201, (res) => res.status(201).json({ message: "Created" })],
    [202, (res) => res.status(202).json({ message: "Accepted" })],
    [204, (res) => res.status(204).send()],

    [304, (res) => res.status(304).send()],

    [400, (res) => res.status(400).json({ message: "BadRequest" })],
    [401, (res) => res.status(401).json({ message: "Unauthorized" })],
    [404, (res) => res.status(404).json({ message: "NotFound" })],

    [500, (res) => res.status(500).json({ message: "ServerError" })]
]);