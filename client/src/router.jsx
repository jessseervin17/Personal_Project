import { createBrowserRouter } from 'react-router';
import App from './App.jsx';

// const router = createBrowserRouter([
//     { path: '/', element: <App /> },
// ]);

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {index: true, element: <App />},
            {path: "/login", element: <Login />},
            {path: "/register", element: <Register />}
        ],
    },
]);

export default router