import { createBrowserRouter } from 'react-router';
import App from './App.jsx';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import TripCreatePage from './pages/TripCreatePage';
import TripDetailPage from './pages/TripDetailPage';
import ActivityCreatePage from './pages/ActivityCreatePage';
import ActivityUpdatePage from './pages/ActivityUpdatePage';
import UpdateInfoPage from './pages/UpdateInfoPage';
import { theLoader, aTrip, hydrater } from './utilities';

// const router = createBrowserRouter([
//     { path: '/', element: <App /> },
// ]);

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        loader: theLoader,
        HydrateFallback: hydrater,
        children: [
            // {index: true, element: <App />},
            {path: "/login", element: <LoginPage />},
            {path: "/register", element: <RegisterPage />},
            {path: "/home", element: <HomePage />},
            {path: "/search", element: <SearchPage />},
            {path: "/trips/new", element: <TripCreatePage />},
            {path: "/trips/:tripId", element: <TripDetailPage />, loader: aTrip},
            {path: "/trips/:tripId/activities/new", element: <ActivityCreatePage />},
            {path: "/trips/:tripId/activities/:activityId", element: <ActivityUpdatePage />},
            {path: "/updateInfo", element: <UpdateInfoPage />},
        ],
    },
]);

export default router