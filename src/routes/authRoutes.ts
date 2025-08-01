import { Request, Response, Router } from "express";
import { createUser, findUser, getUsers } from "../db/users";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import { authMiddleware } from "../middlewares/authMiddleware";

dotenv.config();

const router = Router()

const createToken = (id: number | undefined, name: string | undefined, role: string | undefined) => {
    const payload = {id, name, role}
    return jwt.sign(payload, process.env.JWT_SECRET_KEY as string, {expiresIn: "24h"})
}

router.post('/register', (req: Request, res: Response) => {
    const {username, password} = req.body

    if (findUser(username)) {
        return res.status(400).json({message: 'Пользователь с таким именем уже зарегистрирован'})
    }

    const user = createUser(username, password)
    res.status(200).json({message: `Пользователь ${user.name} успешно создан`})
})

router.post('/login', (req: Request, res: Response) => {
    const {username, password} = req.body
    const user = findUser(username)

    if (!user || !bcrypt.compareSync(password, user.password)) {
        return res.status(400).json({message: 'Неверное имя пользователя или пароль'})
    }

    const token = createToken(user?.id, user?.name, user?.role)
    res.json({token})
})

router.get('/users', authMiddleware, (req: Request, res: Response) => {
    res.json(getUsers())
})

export default router
