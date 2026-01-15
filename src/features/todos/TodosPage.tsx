import { useEffect, useState } from 'react';
import { useCreateTodos, useGetTodos } from './hooks';
import { useNavigate } from 'react-router';
import { useAppSelector } from '../../lib/redux';

export default function TodosPage() {
  const [title, setTitle] = useState('');
  const { data, isLoading, isError } = useGetTodos();
  const { mutate, isPending } = useCreateTodos();

  const authData = useAppSelector((state) => state.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (!authData.isLoggedIn && authData.accessToken === '') {
      navigate('/login');
    }
  }, [authData.isLoggedIn, authData.accessToken, navigate]);

  const onHandleTitle = (value: string) => {
    setTitle(value);
  };

  const onCreateTodo = () => {
    mutate({
      title,
      completed: false,
      date: new Date(),
      priority: 'LOW',
    });
  };

  if (isLoading) return <div>Loading ...</div>;

  if (isError) return <div>Gagal memuat todo</div>;
  return (
    <div>
      <p>List Todo</p>
      <div>
        <button
          onClick={onCreateTodo}
          disabled={isPending}
        >
          buat todo
        </button>
        <input
          placeholder='Masukan Judul'
          onChange={(e) => onHandleTitle(e.target.value)}
        />
      </div>
      <ul>
        {data?.data?.todos.map((todo) => {
          return (
            <li key={todo.id}>
              <p>{todo.title}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
