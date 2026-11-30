export interface ApiResponse<T> {
  data: T;
  meta: Partial<PaginationMeta>;
}

export interface ApiErrorResponse {
  errors?: { message: string }[];
}

export interface PaginationMeta {
  isFirstPage: boolean;
  isLastPage: boolean;
  currentPage: number;
  previousPage: number | null;
  nextPage: number | null;
  pageCount: number;
  totalCount: number;
}
