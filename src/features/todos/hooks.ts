import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createTodo, getTodos } from './api';
import type { ITodo, ITodoBody, ITodosResponse } from './type';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';

export const useGetTodos = () => {
  return useQuery<ITodosResponse, AxiosError>({
    queryKey: ['TODOS'],
    queryFn: () => getTodos(),
  });
};

export const useCreateTodos = () => {
  const queryClient = useQueryClient();
  return useMutation<ITodo, AxiosError, ITodoBody>({
    mutationFn: (body) => createTodo(body),
    onSuccess: () => {
      queryClient.invalidateQueries(['TODOS']);
      toast.success('Todo berhasil di buat');
    },
    onError: () => {
      toast.error('Todo gagal di buat');
    },
  });
};
