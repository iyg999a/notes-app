import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/context';

const PublicRoute = () => {
    const { userData, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (userData) {
        return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
};

export default PublicRoute;