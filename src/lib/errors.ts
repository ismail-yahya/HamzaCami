import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

/**
 * Standard API error JSON envelope shape.
 */
export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
    fieldErrors?: Record<string, string[]>;
  };
}

/**
 * Base class for typed application domain errors.
 */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly fieldErrors?: Record<string, string[]>;

  constructor(
    message: string,
    statusCode: number,
    code: string,
    fieldErrors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = new.target.name;
    this.statusCode = statusCode;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

/** HTTP 400 validation error. */
export class ValidationError extends AppError {
  constructor(
    message = 'Invalid request data',
    fieldErrors?: Record<string, string[]>,
  ) {
    super(message, 400, 'VALIDATION_ERROR', fieldErrors);
  }
}

/** HTTP 401 unauthorized error. */
export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

/** HTTP 404 resource not found error. */
export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404, 'NOT_FOUND');
  }
}

/** HTTP 413 payload too large error. */
export class PayloadTooLargeError extends AppError {
  constructor(message = 'Payload exceeds allowed size limit') {
    super(message, 413, 'PAYLOAD_TOO_LARGE');
  }
}

/** HTTP 415 unsupported media type error. */
export class UnsupportedMediaTypeError extends AppError {
  constructor(message = 'Unsupported media type') {
    super(message, 415, 'UNSUPPORTED_MEDIA_TYPE');
  }
}

/** HTTP 502 external provider failure error. */
export class ExternalProviderError extends AppError {
  constructor(message = 'External service request failed') {
    super(message, 502, 'EXTERNAL_PROVIDER_ERROR');
  }
}

function zodErrorToFieldErrors(error: ZodError): Record<string, string[]> {
  const fieldErrors: Record<string, string[]> = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join('.') : '_root';
    const existing = fieldErrors[key];
    if (existing) {
      existing.push(issue.message);
    } else {
      fieldErrors[key] = [issue.message];
    }
  }
  return fieldErrors;
}

/**
 * Maps any thrown error into a unified JSON `NextResponse` without leaking stack traces.
 */
export function handleApiError(error: unknown): NextResponse<ApiErrorBody> {
  if (error instanceof AppError) {
    const body: ApiErrorBody = {
      error: {
        code: error.code,
        message: error.message,
        ...(error.fieldErrors ? { fieldErrors: error.fieldErrors } : {}),
      },
    };
    return NextResponse.json(body, { status: error.statusCode });
  }

  if (error instanceof ZodError) {
    const body: ApiErrorBody = {
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        fieldErrors: zodErrorToFieldErrors(error),
      },
    };
    return NextResponse.json(body, { status: 400 });
  }

  const body: ApiErrorBody = {
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'An unexpected error occurred',
    },
  };
  return NextResponse.json(body, { status: 500 });
}
