import { useEffect, useState } from 'react';
import { useAppSelector } from '../../lib/redux';

import { useLogin } from './hooks';
import { useNavigate } from 'react-router';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();
  const { accessToken, isLoggedIn } = useAppSelector((state) => state.auth);

  const { mutate, isPending, isError } = useLogin();

  const onLogin = () => {
    mutate({
      email,
      password,
    });
  };

  const onHandleEmail = (value: string) => {
    setEmail(value);
  };

  const onHandlePassword = (value: string) => {
    setPassword(value);
  };

  useEffect(() => {
    if (accessToken !== '' && isLoggedIn) {
      navigate('/');
    }
  }, [accessToken, isLoggedIn, navigate]);

  return (
    <main>
      <section>
        <h1>Selamat Datang</h1>

        <div>
          <div>
            <label>Email</label>
            <input
              placeholder='Masukan Email'
              type='email'
              onChange={(e) => onHandleEmail(e.target.value)}
            />
          </div>

          <div>
            <label>Password</label>
            <input
              placeholder='Masukan Password'
              type='password'
              onChange={(e) => onHandlePassword(e.target.value)}
            />
          </div>
        </div>
        <button
          disabled={isPending}
          onClick={onLogin}
        >
          Login
        </button>
        {isError ? <p className='text-red-500'>Email / Password Salah!</p> : null}
      </section>
    </main>
  );
}
