import { Injectable } from '@nestjs/common';
import { createLogger, format, transports, Logger } from 'winston';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class LoggerService {
  private logger: Logger;

  constructor(private configService: ConfigService) {
    const logLevel = this.configService?.get('LOG_LEVEL') || process.env.LOG_LEVEL || 'info';
    const nodeEnv = this.configService?.get('NODE_ENV') || process.env.NODE_ENV || 'development';

    this.logger = createLogger({
      level: logLevel,
      format: format.combine(
        format.timestamp({
          format: 'YYYY-MM-DD HH:mm:ss',
        }),
        format.errors({ stack: true }),
        format.json(),
      ),
      defaultMeta: { service: 'budget-system-api', environment: nodeEnv },
      transports: [
        // Write all logs with level `error` and below to `error.log`
        new transports.File({ 
          filename: 'logs/error.log', 
          level: 'error',
          maxsize: 5242880, // 5MB
          maxFiles: 5,
        }),
        // Write all logs to `combined.log`
        new transports.File({ 
          filename: 'logs/combined.log',
          maxsize: 5242880, // 5MB
          maxFiles: 5,
        }),
      ],
    });

    // If we're not in production, also log to the console
    if (nodeEnv !== 'production') {
      this.logger.add(new transports.Console({
        format: format.combine(
          format.colorize(),
          format.simple(),
        ),
      }));
    }
  }

  log(level: string, message: string, meta?: any) {
    this.logger.log(level, message, meta);
  }

  error(message: string, trace?: string, meta?: any) {
    this.logger.error(message, { trace, ...meta });
  }

  warn(message: string, meta?: any) {
    this.logger.warn(message, meta);
  }

  info(message: string, meta?: any) {
    this.logger.info(message, meta);
  }

  debug(message: string, meta?: any) {
    this.logger.debug(message, meta);
  }
}