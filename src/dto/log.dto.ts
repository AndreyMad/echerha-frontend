export interface LogDto {
  id: number;
  timestamp: string;
  request: string;
  response: string | null;
  url: string | null;
  method: string | null;
  statusCode: number | null;
  createdAt: string;
  updatedAt: string;
}


