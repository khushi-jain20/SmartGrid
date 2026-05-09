import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ component: Component }) => {
  const token = localStorage.getItem('smartgrid_token');
  return token ? <Component /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
