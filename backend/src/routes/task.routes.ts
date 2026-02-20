import { Router } from 'express';
import {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from '../controllers/task.controller';
import { validate } from '../middleware/validation';
import {
  createTaskSchema,
  updateTaskSchema,
  taskIdSchema,
  getTasksQuerySchema,
} from '../validators/task.validator';

const router = Router();

// Create a new task
router.post('/', validate(createTaskSchema, 'body'), createTask);

// Get all tasks
router.get('/', validate(getTasksQuerySchema, 'query'), getAllTasks);

// Get a specific task by ID
router.get('/:id', validate(taskIdSchema, 'params'), getTaskById);

// Update a task
router.put(
  '/:id',
  validate(taskIdSchema, 'params'),
  validate(updateTaskSchema, 'body'),
  updateTask
);

// Delete a task
router.delete('/:id', validate(taskIdSchema, 'params'), deleteTask);

export default router;
