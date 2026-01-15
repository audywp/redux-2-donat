import { api } from '../../lib/api';
import type { ITodoBody } from './type';

export const getTodos = async () => {
  const response = await api.get('/todos');

  return response.data;
};

export const createTodo = async (body: ITodoBody) => {
  const response = await api.post('/todos', body);

  return response.data;
};
