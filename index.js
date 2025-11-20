import express from 'express'
import path from 'path'
import { routes } from './routes/FormData.route.js'

const app = express()

app.use(express.urlencoded({extended:true}))
app.use(express.json())

app.set("view engine","ejs")
app.use(express.static(path.join(import.meta.dirname,"public")))

app.use(routes)


const PORT = process.env.PORT
app.listen(PORT,() => {
    console.log(`Server is running at ${PORT}`)
})