import axios from 'axios';
import { store } from './redux';

export const api = axios.create({
  baseURL: 'https://todo-list-be-400174736012.asia-southeast2.run.app',
});

api.interceptors.request.use((config) => {
  const state = store.getState();
  if (state.auth.isLoggedIn) {
    config.headers.Authorization = `Bearer ${state.auth.accessToken}`;
    return config;
  }

  return config;
});
