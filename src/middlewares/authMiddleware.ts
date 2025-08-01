import { NextFunction, Request, Response } from "express"
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    if (req.method === "OPTIONS") {
        next()
    }

    try {
        const token = req.headers.authorization?.split(" ")[1]

        if (!token) {
            return res.status(403).json({message: "Пользователь не авторизован"})
        }

        const decodedData = jwt.verify(token, process.env.JWT_SECRET_KEY as string)

        if (Object(decodedData).role !== 'ADMIN') {
            return res.status(403).json({message: "Недостаточно прав"})
        }

        next()
    } catch (error) {
        console.log(error)
        return res.status(403).json({message: "Пользователь не авторизован"})
    }
}