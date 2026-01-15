import { useMutation } from '@tanstack/react-query';
import { doLogin } from './api';
import type { ILoginBody, ILoginResponse } from './type';
import type { AxiosError } from 'axios';
import { toast } from 'sonner';
import { useAppDispatch } from '../../lib/redux';
import { onSuccessLogin } from './authSlice';

export const useLogin = () => {
  const dispatch = useAppDispatch();
  return useMutation<ILoginResponse, AxiosError, ILoginBody>({
    mutationFn: (body) => doLogin(body),
    onSuccess: (data) => {
      dispatch(onSuccessLogin(data.data.token));
      toast.success('Login Berhasil');
    },
    onError: () => {
      toast.error('Email / Password Salah');
    },
  });
};
