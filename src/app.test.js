const request = require('supertest')
const app = require('./app')

test('GET /health returns ok', async () => {
  const res = await request(app).get('/health')
  expect(res.body.status).toBe('ok')
})

test('POST /notes creates a note', async () => {
  const res = await request(app).post('/notes').send({ text: 'Hello' })
  expect(res.status).toBe(201)
  expect(res.body.text).toBe('Hello')
})
