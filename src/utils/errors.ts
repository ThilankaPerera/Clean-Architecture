import { AxiosError } from 'axios';

export class AppError extends Error {
  constructor(
    message: string,
    public readonly code?: string,
    public readonly status?: number
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function toAppError(error: unknown): AppError {
  if (error instanceof AppError) return error;
  if (error instanceof AxiosError) {
    const status = error.response?.status;
    const msg =
      (error.response?.data as { message?: string } | undefined)?.message ??
      error.message ??
      'Request failed';
    return new AppError(String(msg), error.code, status);
  }
  if (error instanceof Error) return new AppError(error.message);
  return new AppError('Unknown error');
}
