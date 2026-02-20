import { Request, Response, NextFunction } from 'express';
import { taskStore } from '../services/taskStore';
import { CreateTaskDTO, UpdateTaskDTO } from '../models/task.model';

export const createTask = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const taskData: CreateTaskDTO = req.body;
    const task = taskStore.createTask(taskData);

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllTasks = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const filters = req.query;
    const tasks = taskStore.getAllTasks(filters);

    res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: tasks,
      count: tasks.length,
    });
  } catch (error) {
    next(error);
  }
};

export const getTaskById = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const { id } = req.params;
    const task = taskStore.getTaskById(id);

    if (!task) {
      res.status(404).json({
        success: false,
        error: {
          message: 'Task not found',
          statusCode: 404,
        },
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Task retrieved successfully',
      data: task,
    });
  } catch (error) {
    next(error);
  }
};

export const updateTask = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const { id } = req.params;
    const taskData: UpdateTaskDTO = req.body;

    // Check if task exists
    const existingTask = taskStore.getTaskById(id);

    if (!existingTask) {
      res.status(404).json({
        success: false,
        error: {
          message: 'Task not found',
          statusCode: 404,
        },
      });
      return;
    }

    // Check if task is completed
    if (existingTask.status === 'completed') {
      res.status(400).json({
        success: false,
        error: {
          message: 'Cannot update a completed task. Completed tasks are read-only.',
          statusCode: 400,
        },
      });
      return;
    }

    const updatedTask = taskStore.updateTask(id, taskData);

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const { id } = req.params;
    const deleted = taskStore.deleteTask(id);

    if (!deleted) {
      res.status(404).json({
        success: false,
        error: {
          message: 'Task not found',
          statusCode: 404,
        },
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
