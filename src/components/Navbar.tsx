import { useNavigate } from 'react-router';
import { useAppDispatch, useAppSelector } from '../lib/redux';
import { onLogOut } from '../features/auth/authSlice';
import { changeLanguage, changeTheme } from '../config/globalConfigSlice';
import type { TLanguage } from '../config/type';
import { language } from '../config/languageLibrary';

export default function Navbar() {
  const authData = useAppSelector((state) => state.auth);
  const configData = useAppSelector((state) => state.config);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const onHandleLogout = () => {
    dispatch(onLogOut());
  };

  const onHandleTheme = () => {
    if (configData.theme === 'dark') {
      dispatch(changeTheme('light'));
    } else {
      dispatch(changeTheme('dark'));
    }
  };

  const handleChangeLanguage = (value: TLanguage) => {
    dispatch(changeLanguage(value));
  };
  return (
    <nav className='flex justify-evenly items-center'>
      <div>
        <h1>Audy's Page</h1>
      </div>

      <div>
        <ul className='flex gap-6'>
          <li>{language[configData.language].Home}</li>
          <li>Todo</li>
          <li>{language[configData.language].About}</li>
        </ul>
      </div>

      <div className='flex gap-4'>
        {authData.isLoggedIn ? (
          <div>
            <button onClick={onHandleLogout}>{language[configData.language]['Log Out']}</button>
          </div>
        ) : (
          <div>
            <button onClick={() => navigate('/login')}>Login</button>
            <button onClick={() => navigate('/register')}>Register</button>
          </div>
        )}

        <div>
          <select
            value={configData.language}
            onChange={(e) => handleChangeLanguage(e.target.value as TLanguage)}
          >
            <option value={'ID'}>ID</option>
            <option value={'US'}>US</option>
          </select>
        </div>

        <div>
          <button onClick={onHandleTheme}>{language[configData.language]['Change Theme']}</button>
        </div>
      </div>
    </nav>
  );
}
