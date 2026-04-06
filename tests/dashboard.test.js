const request = require('supertest');
const app = require('../index');
const { setupTestData, cleanupTestData } = require('./setup');

describe('Dashboard Routes', () => {
  let adminToken, analystToken, viewerToken;

  beforeAll(async () => {
    await setupTestData();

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

  describe('GET /dashboard/summary', () => {
    it('should return summary for admin', async () => {
      const response = await request(app)
        .get('/api/dashboard/summary')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('totalIncome');
      expect(response.body).toHaveProperty('totalExpense');
      expect(response.body).toHaveProperty('netBalance');
      expect(typeof response.body.totalIncome).toBe('number');
    });

    it('should return summary for analyst', async () => {
      const response = await request(app)
        .get('/api/dashboard/summary')
        .set('Authorization', `Bearer ${analystToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('totalIncome');
    });

    it('should return summary for viewer', async () => {
      const response = await request(app)
        .get('/api/dashboard/summary')
        .set('Authorization', `Bearer ${viewerToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('totalIncome');
    });

    it('should return 401 without token', async () => {
      const response = await request(app)
        .get('/api/dashboard/summary');

      expect(response.status).toBe(401);
    });
  });

  describe('GET /dashboard/category-totals', () => {
    it('should return category totals', async () => {
      const response = await request(app)
        .get('/api/dashboard/category-totals')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(typeof response.body).toBe('object');
      // Should have Salary and Rent categories
      expect(response.body).toHaveProperty('Salary');
      expect(response.body).toHaveProperty('Rent');
    });
  });

  describe('GET /dashboard/monthly-totals', () => {
    it('should return monthly totals', async () => {
      const response = await request(app)
        .get('/api/dashboard/monthly-totals')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(typeof response.body).toBe('object');
      // Should have 2024-01
      expect(response.body).toHaveProperty('2024-01');
    });
  });

  describe('GET /dashboard/recent', () => {
    it('should return recent transactions', async () => {
      const response = await request(app)
        .get('/api/dashboard/recent')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);
      expect(response.body[0]).toHaveProperty('amount');
      expect(response.body[0]).toHaveProperty('type');
    });
  });
});