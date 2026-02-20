import morgan from 'morgan';

// Create a custom token for response time in milliseconds
morgan.token('response-time-ms', (req, res) => {
  const responseTime = res.getHeader('X-Response-Time');
  return responseTime ? `${responseTime}ms` : '0ms';
});

// Custom format: [METHOD] /endpoint - Execution time: Xms
const logFormat = '[:method] :url - Execution time: :response-time[ms]ms';

export const requestLogger = morgan(logFormat);
