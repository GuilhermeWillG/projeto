import request from 'supertest';
import app, { initDb } from '../src/app.js';
import { sequelize } from '../src/database/index.js';

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  await initDb();
});
afterAll(async () => {
  await sequelize.close();
});

describe('Auth', () => {
  it('should register and login', async () => {
    const reg = await request(app).post('/register').send({
      name: 'Fulano', email: 'fulano@test.com', password: '123456'
    });
    expect(reg.status).toBe(201);

    const login = await request(app).post('/login').send({
      email: 'fulano@test.com', password: '123456'
    });
    expect(login.status).toBe(200);
    expect(login.body.token).toBeDefined();
  });

  it('should prevent duplicate email', async () => {
    await request(app).post('/register').send({
      name: 'A', email: 'dup@test.com', password: '123456'
    });
    const dup = await request(app).post('/register').send({
      name: 'B', email: 'dup@test.com', password: '123456'
    });
    expect(dup.status).toBe(409);
  });
});
