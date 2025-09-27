import Joi from 'joi';
import { Request, Response, NextFunction } from 'express';
export declare const createTaskSchema: Joi.ObjectSchema<any>;
export declare const updateTaskSchema: Joi.ObjectSchema<any>;
export declare const validateCreateTask: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const validateUpdateTask: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
export declare const validateTaskId: (req: Request, res: Response, next: NextFunction) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=validation.d.ts.map