import request from 'supertest';
import app from '../app.js'; // We need to export app from server.js

describe('Health endpoint', () => {
  it('should return 200 OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('status', 'ok');
  });
});
