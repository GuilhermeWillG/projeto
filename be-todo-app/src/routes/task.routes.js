import { Router } from 'express';
import { Task } from '../models/task.js';
import jwt from 'jsonwebtoken';
import { auth } from '../middlewares/auth.js';

const router = Router();
router.use(auth);

router.use((req, res, next) => {
  const h = req.headers.authorization || '';
  const token = h.startsWith('Bearer ') ? h.slice(7) : null;
  if (!token) return res.status(401).json({ message: 'Token ausente' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'dev');
    req.userId = payload.userId;
    next();
  } catch {
    return res.status(401).json({ message: 'Token inválido' });
  }
});

router.get('/', async (req, res) => {
  const tasks = await Task.findAll({ where: { userId: req.userId, completed: false }, order: [['id','DESC']] });
  res.json(tasks);
});

router.post('/', async (req, res) => {
  
  const { description, priority, details  } = req.body;
  if (!description || !['Alta','Média','Baixa'].includes(priority)) {
    return res.status(400).json({ message: 'Dados inválidos' });
  }

  const task = await Task.create({
    description,
    priority,
    userId: req.userId,
    details: details || null 
  });

  return res.status(201).json(task);
  
});

router.patch('/:id/complete', async (req, res) => {
  const id = Number(req.params.id);
  const task = await Task.findOne({ where: { id, userId: req.userId } });
  if (!task) return res.status(404).json({ message: 'Tarefa não encontrada' });
  task.completed = true;
  await task.save();
  res.json({ message: 'Concluída' });
});

export default router;
