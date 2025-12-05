import 'dotenv/config';
import express from 'express';
import usersRouter from './routes/users.routes.js';
import tasksRouter from './routes/tasks.routes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/users', usersRouter);
app.use('/tasks', tasksRouter);

app.get('/', (req, res) => {
  res.json({ message: 'API funcionando' });
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
