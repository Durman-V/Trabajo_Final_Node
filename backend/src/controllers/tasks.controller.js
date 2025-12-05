import { prisma } from '../prisma/client.js';

export const createTask = async (req, res) => {
  try {
    const { title, userId } = req.body;
    if (!title || !userId)
      return res.status(400).json({ error: 'title y userId son obligatorios' });

    const uid = Number(userId);
    if (isNaN(uid)) return res.status(400).json({ error: 'userId debe ser numérico' });

    const user = await prisma.user.findUnique({ where: { id: uid } });
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });

    const task = await prisma.task.create({ data: { title, userId: uid } });
    res.status(201).json(task);
  } catch {
    res.status(500).json({ error: 'Error al crear tarea' });
  }
};

export const getTasks = async (_req, res) => {
  try {
    const tasks = await prisma.task.findMany({ include: { user: true } });
    res.json(tasks);
  } catch {
    res.status(500).json({ error: 'Error al obtener tareas' });
  }
};

export const getTasksByUser = async (req, res) => {
  try {
    const uid = Number(req.params.userId);
    if (isNaN(uid)) return res.status(400).json({ error: 'userId inválido' });

    const tasks = await prisma.task.findMany({ where: { userId: uid } });
    res.json(tasks);
  } catch {
    res.status(500).json({ error: 'Error al obtener tareas por usuario' });
  }
};
