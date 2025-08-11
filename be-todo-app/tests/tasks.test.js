import request from 'supertest';
import app, { initDb } from '../src/app.js';
import { sequelize } from '../src/database/index.js';

process.env.JWT_SECRET = process.env.JWT_SECRET || 'testsecret';

let token = '';

beforeAll(async () => {
  process.env.NODE_ENV = 'test';
  await initDb();
  await request(app).post('/register').send({
    name: 'User', email: 'user@test.com', password: '123456'
  });
  const login = await request(app).post('/login').send({
    email: 'user@test.com', password: '123456'
  });
  token = login.body.token;
});
afterAll(async () => {
  await sequelize.close();
});

describe('Tasks', () => {
  it('should create and list pending tasks', async () => {
    const create = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'Estudar Node', priority: 'Alta' });
    expect(create.status).toBe(201);

    const list = await request(app)
      .get('/tasks')
      .set('Authorization', `Bearer ${token}`);
    expect(list.status).toBe(200);
    expect(Array.isArray(list.body)).toBe(true);
    expect(list.body.length).toBeGreaterThan(0);
  });

  it('should complete a task', async () => {
    const created = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${token}`)
      .send({ description: 'Testar', priority: 'Média' });
    const id = created.body.id;

    const done = await request(app)
      .patch(`/tasks/${id}/complete`)
      .set('Authorization', `Bearer ${token}`)
      .send();
    expect(done.status).toBe(200);

    const list = await request(app)
      .get('/tasks')
      .set('Authorization', `Bearer ${token}`);
    const stillThere = list.body.find(t => t.id === id);
    expect(stillThere).toBeUndefined();
  });
});
