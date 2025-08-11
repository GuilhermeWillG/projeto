import { Task } from '../models/task.js';

export const createTask = async (req, res, next) => {
  try {
    const { description, priority } = req.body;
    const task = await Task.create({ description, priority, userId: req.userId });
    return res.status(201).json(task);
  } catch (err) { next(err); }
};

export const listPending = async (req, res, next) => {
  try {
    const tasks = await Task.findAll({
      where: { userId: req.userId, completed: false },
      order: [['id', 'DESC']]
    });
    return res.json(tasks);
  } catch (err) { next(err); }
};

export const completeTask = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const task = await Task.findOne({ where: { id, userId: req.userId } });
    if (!task) return res.status(404).json({ message: 'Tarefa não encontrada' });

    task.completed = true;
    await task.save();
    return res.json({ message: 'Concluída' });
  } catch (err) { next(err); }
};
