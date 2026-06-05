// 1. Initialize Fastify with its built-in, high-performance logger enabled
const fastify = require('fastify')({ logger: true })
const port = 4000

// 2. Middleware replacement: Fastify uses "Hooks" to intercept requests/responses
// This hook adds CORS headers before sending any response
fastify.addHook('onSend', async (request, reply, payload) => {
  reply.header('Access-Control-Allow-Origin', '*')
  reply.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')
  return payload // You must return the payload in an onSend hook
})

// This hook runs after the response has been completely sent out (Replaces your res.on('finish') logic)
fastify.addHook('onResponse', async (request, reply) => {
  fastify.log.info(`Custom Log -> Route: ${request.url} | Method: ${request.method} | Status: ${reply.statusCode}`)
})

// 3. Define your routes
fastify.get('/', async (request, reply) => {
  return 'Hello World Fastify!' // Fastify automatically handles strings and JSON objects
})

fastify.get('/profile', async (request, reply) => {
  return 'Hello Profile!'
})

fastify.get('/contact', async (request, reply) => {
  return 'Hello Contact!'
})

// 4. Start the server
const start = async () => {
  try {
    // Fastify requires '0.0.0.0' to accept external network requests comfortably
    await fastify.listen({ port: port, host: '0.0.0.0' })
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}
start()