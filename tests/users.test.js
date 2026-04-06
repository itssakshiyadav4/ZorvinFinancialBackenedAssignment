const request = require('supertest');
const app = require('../index');
const { setupTestData, cleanupTestData } = require('./setup');

describe('User Routes', () => {
  let adminToken, analystToken, viewerToken;

  beforeAll(async () => {
    const users = await setupTestData();

    // Get tokens
    const adminLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@test.com', password: 'admin123' });
    adminToken = adminLogin.body.token;

    const analystLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: 'analyst@test.com', password: 'analyst123' });
    analystToken = analystLogin.body.token;

    const viewerLogin = await request(app)
      .post('/api/auth/login')
      .send({ email: 'viewer@test.com', password: 'viewer123' });
    viewerToken = viewerLogin.body.token;
  });

  afterAll(async () => {
    await cleanupTestData();
  });

  describe('GET /users', () => {
    it('should return users list for admin', async () => {
      const response = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
    });

    it('should return 403 for analyst', async () => {
      const response = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${analystToken}`);

      expect(response.status).toBe(403);
      expect(response.body.error).toBe('Insufficient permissions');
    });

    it('should return 403 for viewer', async () => {
      const response = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${viewerToken}`);

      expect(response.status).toBe(403);
      expect(response.body.error).toBe('Insufficient permissions');
    });

    it('should return 401 without token', async () => {
      const response = await request(app)
        .get('/api/users');

      expect(response.status).toBe(401);
      expect(response.body.error).toBe('Access token required');
    });
  });

  describe('POST /users', () => {
    it('should create user for admin', async () => {
      const response = await request(app)
        .post('/api/users')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Created User',
          email: 'created@test.com',
          password: 'password123',
          role: 'ANALYST',
        });

      expect(response.status).toBe(201);
      expect(response.body.email).toBe('created@test.com');
    });

    it('should return 403 for analyst', async () => {
      const response = await request(app)
        .post('/api/users')
        .set('Authorization', `Bearer ${analystToken}`)
        .send({
          name: 'Test User',
          email: 'test@test.com',
          password: 'password123',
          role: 'VIEWER',
        });

      expect(response.status).toBe(403);
    });
  });

  describe('PUT /users/:id', () => {
    it('should update user for admin', async () => {
      const users = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${adminToken}`);
      const userId = users.body.find(u => u.email === 'created@test.com').id;

      const response = await request(app)
        .put(`/api/users/${userId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          name: 'Updated User',
        });

      expect(response.status).toBe(200);
      expect(response.body.name).toBe('Updated User');
    });
  });

  describe('DELETE /users/:id', () => {
    it('should delete user for admin', async () => {
      const users = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${adminToken}`);
      const userId = users.body.find(u => u.email === 'created@test.com').id;

      const response = await request(app)
        .delete(`/api/users/${userId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(204);
    });
  });
});