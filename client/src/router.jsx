import { createBrowserRouter } from 'react-router';
import App from './App.jsx';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';

// const router = createBrowserRouter([
//     { path: '/', element: <App /> },
// ]);

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            // {index: true, element: <App />},
            {path: "/home", element: <HomePage />},
            {path: "/login", element: <LoginPage />},
            {path: "/register", element: <RegisterPage />}
        ],
    },
]);

export default router