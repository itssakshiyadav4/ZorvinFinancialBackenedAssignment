const request = require('supertest');
const app = require('../index');

describe('Health Route', () => {
  describe('GET /health', () => {
    it('should return server status', async () => {
      const response = await request(app)
        .get('/health');

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('message', 'Server is running');
    });
  });
});