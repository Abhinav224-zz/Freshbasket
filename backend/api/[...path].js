const jsonServer = require('json-server')
const path = require('path')

const server = jsonServer.create()
const router = jsonServer.router(path.join(__dirname, '..', 'db.json'))

server.use(jsonServer.defaults())
server.use(jsonServer.bodyParser)
server.use(router)

module.exports = server
