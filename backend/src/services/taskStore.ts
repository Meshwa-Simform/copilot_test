import { Task, CreateTaskDTO, UpdateTaskDTO, TaskFilterOptions } from '../models/task.model';
import { v4 as uuidv4 } from 'uuid';

class TaskStore {
  private tasks: Map<string, Task> = new Map();

  createTask(taskData: CreateTaskDTO): Task {
    const id = uuidv4();
    const now = new Date();
    
    const task: Task = {
      id,
      title: taskData.title,
      description: taskData.description || '',
      status: taskData.status || 'pending',
      priority: taskData.priority || 'medium',
      dueDate: taskData.dueDate ? new Date(taskData.dueDate) : null,
      createdAt: now,
      updatedAt: now,
    };

    this.tasks.set(id, task);
    return task;
  }

  getAllTasks(filters?: TaskFilterOptions): Task[] {
    let tasks = Array.from(this.tasks.values());

    // Apply filters
    if (filters) {
      // Filter by status
      if (filters.status) {
        tasks = tasks.filter(task => task.status === filters.status);
      }

      // Filter by priority
      if (filters.priority) {
        tasks = tasks.filter(task => task.priority === filters.priority);
      }

      // Search in title and description
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        tasks = tasks.filter(task => 
          task.title.toLowerCase().includes(searchLower) ||
          task.description.toLowerCase().includes(searchLower)
        );
      }

      // Sort tasks
      if (filters.sortBy) {
        const sortOrder = filters.sortOrder === 'desc' ? -1 : 1;
        
        tasks.sort((a, b) => {
          if (filters.sortBy === 'priority') {
            const priorityOrder = { low: 1, medium: 2, high: 3 };
            return (priorityOrder[a.priority] - priorityOrder[b.priority]) * sortOrder;
          } else if (filters.sortBy === 'dueDate') {
            const aDate = a.dueDate ? a.dueDate.getTime() : Infinity;
            const bDate = b.dueDate ? b.dueDate.getTime() : Infinity;
            return (aDate - bDate) * sortOrder;
          } else {
            // For createdAt and updatedAt
            const aTime = a[filters.sortBy as 'createdAt' | 'updatedAt'].getTime();
            const bTime = b[filters.sortBy as 'createdAt' | 'updatedAt'].getTime();
            return (aTime - bTime) * sortOrder;
          }
        });
      }
    }

    return tasks;
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks.get(id);
  }

  updateTask(id: string, taskData: UpdateTaskDTO): Task | undefined {
    const task = this.tasks.get(id);
    
    if (!task) {
      return undefined;
    }

    const updatedTask: Task = {
      ...task,
      ...(taskData.title !== undefined && { title: taskData.title }),
      ...(taskData.description !== undefined && { description: taskData.description }),
      ...(taskData.status !== undefined && { status: taskData.status }),
      ...(taskData.priority !== undefined && { priority: taskData.priority }),
      ...(taskData.dueDate !== undefined && { 
        dueDate: taskData.dueDate === null ? null : new Date(taskData.dueDate) 
      }),
      updatedAt: new Date(),
    };

    this.tasks.set(id, updatedTask);
    return updatedTask;
  }

  deleteTask(id: string): boolean {
    return this.tasks.delete(id);
  }
}

// Export a singleton instance
export const taskStore = new TaskStore();
