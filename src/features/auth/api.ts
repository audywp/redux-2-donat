import { api } from '../../lib/api';
import type { ILoginBody } from './type';

export const doLogin = async (body: ILoginBody) => {
  const response = await api.post('/auth/login', body);

  return response.data;
};
