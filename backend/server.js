const jsonServer = require('json-server')
const cors = require('cors')
const path = require('path')

const server = jsonServer.create()
const router = jsonServer.router(path.join(__dirname, 'db.json'))
const middlewares = jsonServer.defaults()

server.use(cors({ origin: '*', credentials: true }))
server.use(middlewares)
server.use(jsonServer.bodyParser)
server.use(router)

const PORT = process.env.PORT || 5000
server.listen(PORT, () => {
  console.log(`🚀 Backend server running at http://localhost:${PORT}`)
})

module.exports = server
