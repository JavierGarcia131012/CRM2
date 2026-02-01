/**
 * Clases de error personalizadas para la aplicación
 * 
 * Estructura de clases heredadas de Error para mejor manejo
 * de errores en toda la aplicación
 */

/**
 * Clase base de error de aplicación
 */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode: number = 500) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);

    this.statusCode = statusCode;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Error de validación (400)
 */
export class ValidationError extends AppError {
  public readonly errors: Record<string, string[]>;

  constructor(message: string = 'Errores de validación', errors: Record<string, string[]> = {}) {
    super(message, 400);
    Object.setPrototypeOf(this, ValidationError.prototype);
    this.errors = errors;
  }
}

/**
 * Error de no autorizado (401)
 */
export class UnauthorizedError extends AppError {
  constructor(message: string = 'No autorizado') {
    super(message, 401);
    Object.setPrototypeOf(this, UnauthorizedError.prototype);
  }
}

/**
 * Error de acceso prohibido (403)
 */
export class ForbiddenError extends AppError {
  constructor(message: string = 'Acceso prohibido') {
    super(message, 403);
    Object.setPrototypeOf(this, ForbiddenError.prototype);
  }
}

/**
 * Error de recurso no encontrado (404)
 */
export class NotFoundError extends AppError {
  constructor(message: string = 'Recurso no encontrado', public resource?: string) {
    super(message, 404);
    Object.setPrototypeOf(this, NotFoundError.prototype);
  }
}

/**
 * Error de conflicto (409)
 */
export class ConflictError extends AppError {
  constructor(message: string = 'Conflicto') {
    super(message, 409);
    Object.setPrototypeOf(this, ConflictError.prototype);
  }
}

/**
 * Error de recurso ya existe (409)
 */
export class DuplicateError extends AppError {
  constructor(message: string = 'El recurso ya existe') {
    super(message, 409);
    Object.setPrototypeOf(this, DuplicateError.prototype);
  }
}

/**
 * Error de servidor interno (500)
 */
export class InternalServerError extends AppError {
  constructor(message: string = 'Error interno del servidor') {
    super(message, 500);
    Object.setPrototypeOf(this, InternalServerError.prototype);
  }
}

/**
 * Error de base de datos (500)
 */
export class DatabaseError extends AppError {
  constructor(message: string = 'Error en la base de datos') {
    super(message, 500);
    Object.setPrototypeOf(this, DatabaseError.prototype);
  }
}

/**
 * Error de autenticación fallida (401)
 */
export class AuthenticationError extends AppError {
  constructor(message: string = 'Error en la autenticación') {
    super(message, 401);
    Object.setPrototypeOf(this, AuthenticationError.prototype);
  }
}

/**
 * Error de business logic (422)
 */
export class BusinessLogicError extends AppError {
  constructor(message: string = 'Error de lógica de negocio') {
    super(message, 422);
    Object.setPrototypeOf(this, BusinessLogicError.prototype);
  }
}

/**
 * Tipo para error genérico
 */
export interface ErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
  statusCode?: number;
}

/**
 * Utilidad para verificar si un error es operacional
 */
export function isOperationalError(error: any): error is AppError {
  if (error instanceof AppError) {
    return error.isOperational;
  }
  return false;
}
