import express from 'express'
import http from 'http'
import 'dotenv/config'
import cors from 'cors'
import { initSocket } from './socket/index.js'

const app = express()
app.use(cors())

export const server = http.createServer(app)
initSocket(server)

const PORT = process.env.PORT || 3001

server.listen(PORT, () => {
    console.log(`Server is running on PORT: ${PORT}`)
})

