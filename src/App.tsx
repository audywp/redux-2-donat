import { Route, Routes } from 'react-router';
import TodosPage from './features/todos/TodosPage';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import Navbar from './components/Navbar';
import { useAppSelector } from './lib/redux';

export default function App() {
  const configData = useAppSelector((state) => state.config);
  const isDark = configData.theme === 'dark';
  return (
    <div className={`h-screen ${isDark ? 'bg-black text-white' : 'bg-white text-black'}`}>
      <Navbar />
      <Routes>
        <Route
          path='/'
          element={<TodosPage />}
        />

        <Route
          path='/login'
          element={<LoginPage />}
        />

        <Route
          path='/register'
          element={<RegisterPage />}
        />
      </Routes>
    </div>
  );
}
