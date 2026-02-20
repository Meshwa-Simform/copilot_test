import Joi from 'joi';

export const createTaskSchema = Joi.object({
  title: Joi.string()
    .trim()
    .min(1)
    .max(200)
    .required()
    .messages({
      'string.empty': 'Title is required',
      'string.min': 'Title must be at least 1 character long',
      'string.max': 'Title must not exceed 200 characters',
      'any.required': 'Title is required',
    }),
  description: Joi.string()
    .trim()
    .min(1)
    .max(1000)
    .optional()
    .allow('')
    .default('')
    .messages({
      'string.min': 'Description must be at least 1 character long',
      'string.max': 'Description must not exceed 1000 characters',
    }),
  status: Joi.string()
    .trim()
    .valid('pending', 'in-progress', 'completed')
    .optional()
    .default('pending')
    .messages({
      'any.only': 'Status must be one of: pending, in-progress, completed',
    }),
  priority: Joi.string()
    .trim()
    .valid('low', 'medium', 'high')
    .optional()
    .default('medium')
    .messages({
      'any.only': 'Priority must be one of: low, medium, high',
    }),
  dueDate: Joi.date()
    .iso()
    .optional()
    .when('priority', {
      is: 'high',
      then: Joi.date()
        .iso()
        .max(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
        .required()
        .messages({
          'any.required': 'Due date is required for high priority tasks',
          'date.max': 'Due date for high priority tasks must be within 7 days from now',
        }),
    })
    .messages({
      'date.format': 'Due date must be a valid ISO 8601 date',
      'date.base': 'Due date must be a valid date',
    }),
});

export const updateTaskSchema = Joi.object({
  title: Joi.string()
    .trim()
    .min(1)
    .max(200)
    .optional()
    .messages({
      'string.empty': 'Title cannot be empty',
      'string.min': 'Title must be at least 1 character long',
      'string.max': 'Title must not exceed 200 characters',
    }),
  description: Joi.string()
    .trim()
    .min(1)
    .max(1000)
    .allow('')
    .optional()
    .messages({
      'string.min': 'Description must be at least 1 character long',
      'string.max': 'Description must not exceed 1000 characters',
    }),
  status: Joi.string()
    .trim()
    .valid('pending', 'in-progress', 'completed')
    .optional()
    .messages({
      'any.only': 'Status must be one of: pending, in-progress, completed',
    }),
  priority: Joi.string()
    .trim()
    .valid('low', 'medium', 'high')
    .optional()
    .messages({
      'any.only': 'Priority must be one of: low, medium, high',
    }),
  dueDate: Joi.date()
    .iso()
    .allow(null)
    .optional()
    .when('priority', {
      is: 'high',
      then: Joi.date()
        .iso()
        .max(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
        .required()
        .messages({
          'any.required': 'Due date is required when updating to high priority',
          'date.max': 'Due date for high priority tasks must be within 7 days from now',
        }),
    })
    .messages({
      'date.format': 'Due date must be a valid ISO 8601 date',
      'date.base': 'Due date must be a valid date',
    }),
}).min(1).messages({
  'object.min': 'At least one field must be provided for update',
});

export const taskIdSchema = Joi.object({
  id: Joi.string()
    .uuid()
    .required()
    .messages({
      'string.guid': 'Invalid task ID format',
      'any.required': 'Task ID is required',
    }),
});

export const getTasksQuerySchema = Joi.object({
  status: Joi.string()
    .trim()
    .valid('pending', 'in-progress', 'completed')
    .optional()
    .messages({
      'any.only': 'Status must be one of: pending, in-progress, completed',
    }),
  priority: Joi.string()
    .trim()
    .valid('low', 'medium', 'high')
    .optional()
    .messages({
      'any.only': 'Priority must be one of: low, medium, high',
    }),
  sortBy: Joi.string()
    .trim()
    .valid('priority', 'createdAt', 'updatedAt', 'dueDate')
    .optional()
    .messages({
      'any.only': 'SortBy must be one of: priority, createdAt, updatedAt, dueDate',
    }),
  sortOrder: Joi.string()
    .trim()
    .valid('asc', 'desc')
    .optional()
    .default('asc')
    .messages({
      'any.only': 'SortOrder must be either asc or desc',
    }),
  search: Joi.string()
    .trim()
    .min(1)
    .max(200)
    .optional()
    .messages({
      'string.min': 'Search must be at least 1 character long',
      'string.max': 'Search must not exceed 200 characters',
    }),
});
