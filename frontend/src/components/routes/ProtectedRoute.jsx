import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/context';

const ProtectedRoute = () => {
    const { userData, loading } = useAuth();

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!userData) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;