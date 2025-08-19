export type BaseResponse<T extends object | Record<string, unknown>> = {
  result: T;
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
};

export type BaseListResponse<T extends object | Record<string, unknown>> = {
  results: T[];
  info: {
    seed: string;
    results: number;
    page: number;
    version: string;
  };
};
