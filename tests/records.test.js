const request = require('supertest');
const app = require('../index');
const { setupTestData, cleanupTestData } = require('./setup');

describe('Financial Records Routes', () => {
  let adminToken, analystToken, viewerToken, adminId;

  beforeAll(async () => {
    const users = await setupTestData();
    adminId = users.admin.id;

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

  describe('GET /records', () => {
    it('should return records for admin', async () => {
      const response = await request(app)
        .get('/api/records')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('records');
      expect(response.body).toHaveProperty('pagination');
      expect(Array.isArray(response.body.records)).toBe(true);
    });

    it('should return records for analyst', async () => {
      const response = await request(app)
        .get('/api/records')
        .set('Authorization', `Bearer ${analystToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('records');
    });

    it('should return 403 for viewer', async () => {
      const response = await request(app)
        .get('/api/records')
        .set('Authorization', `Bearer ${viewerToken}`);

      expect(response.status).toBe(403);
    });

    it('should filter records by type', async () => {
      const response = await request(app)
        .get('/api/records?type=INCOME')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.records.every(record => record.type === 'INCOME')).toBe(true);
    });

    it('should paginate records', async () => {
      const response = await request(app)
        .get('/api/records?page=1&limit=1')
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(200);
      expect(response.body.records.length).toBeLessThanOrEqual(1);
      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(1);
    });
  });

  describe('POST /records', () => {
    it('should create record for admin', async () => {
      const response = await request(app)
        .post('/api/records')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          amount: 1000.00,
          type: 'EXPENSE',
          category: 'Food',
          date: '2024-01-10',
          notes: 'Test expense',
        });

      expect(response.status).toBe(201);
      expect(response.body.amount).toBe(1000);
      expect(response.body.type).toBe('EXPENSE');
    });

    it('should return 403 for analyst', async () => {
      const response = await request(app)
        .post('/api/records')
        .set('Authorization', `Bearer ${analystToken}`)
        .send({
          amount: 500.00,
          type: 'INCOME',
          category: 'Bonus',
          date: '2024-01-15',
        });

      expect(response.status).toBe(403);
    });

    it('should return 400 for invalid data', async () => {
      const response = await request(app)
        .post('/api/records')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          amount: -100,
          type: 'INVALID',
          category: '',
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('errors');
    });
  });

  describe('PUT /records/:id', () => {
    it('should update record for admin', async () => {
      const records = await request(app)
        .get('/api/records')
        .set('Authorization', `Bearer ${adminToken}`);
      const recordId = records.body.records.find(r => r.category === 'Food').id;

      const response = await request(app)
        .put(`/api/records/${recordId}`)
        .set('Authorization', `Bearer ${adminToken}`)
        .send({
          amount: 1200.00,
          notes: 'Updated expense',
        });

      expect(response.status).toBe(200);
      expect(response.body.amount).toBe(1200);
    });
  });

  describe('DELETE /records/:id', () => {
    it('should soft delete record for admin', async () => {
      const records = await request(app)
        .get('/api/records')
        .set('Authorization', `Bearer ${adminToken}`);
      const recordId = records.body.records.find(r => r.category === 'Food').id;

      const response = await request(app)
        .delete(`/api/records/${recordId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(response.status).toBe(204);

      // Verify record is soft deleted
      const checkResponse = await request(app)
        .get(`/records/${recordId}`)
        .set('Authorization', `Bearer ${adminToken}`);

      expect(checkResponse.status).toBe(404);
    });
  });
});