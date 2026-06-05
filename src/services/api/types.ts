/** Generic envelope for documented APIs; JSONPlaceholder returns raw objects. */
export type ApiListResponse<T> = {
  data: T[];
  meta?: { total?: number };
};

export type ApiErrorBody = {
  message?: string;
  code?: string;
};
