import { isLoggedIn } from '../services/api';

const ProtectedRoute = ({ children, onRedirect }) => {
  if (!isLoggedIn()) {
    onRedirect('admin-login');
    return null;
  }
  return children;
};

export default ProtectedRoute;