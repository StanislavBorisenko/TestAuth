import express from 'express';
import dotenv from 'dotenv';
import router from './routes/authRoutes';

dotenv.config()

const app = express()
app.use(express.json())

app.use('/auth', router)

const PORT = 5000
app.listen(PORT, () => {
    console.log(`Server запущен на порте ${PORT}`)
})