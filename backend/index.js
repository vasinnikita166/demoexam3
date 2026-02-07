const PORT = 9001
const URLDB = 'mongodb://localhost:27017'

const express = require('express')
const cors = require('cors')
const jsonwebtoken = require('jsonwebtoken')
const mongoose = require('mongoose')
const User = require('./models/User')


const app = express()

app.use(cors())
app.use(express.json())

app.get('/tablebox', (req, res) => {

    const tables = [
        {id: 1, fio: 'Никита Васин', adress: 'А777МР77', phone: '+7 900 000-00-00', uslugi: 'Общий клининг', status: 'Новое'}
    ]

    res.json({
        data: tables
    })
})

app.post('/addapplication', async (req, res) => {
    console.log(req.body)
    res.json({
        message: 'Вы оформили успешно заявку'
    })
})

app.post('/registration', async (req, res) => {
    console.log(req.body)
    const {login, password, fio, phone, email} = req.body
    const user = new User({login, password, fio, phone, email})
    await user.save()
    res.json({
        message: 'Вы успешно зарегистрировались!'
    })
})
app.post('/login', (req, res) => {
    console.log(req.body)
    res.json({
        message: 'Вы успешно авторизованы!'
    })
})

const start = async () => {
    try {
        await mongoose.connect(URLDB, {authSource: "admin"})
        app.listen(PORT, () => console.log(`Сервер запущен на ${PORT} порте`))
    } catch (e) {
        console.log(e)
    }
}

start()