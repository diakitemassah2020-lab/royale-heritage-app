import { Navigate } from 'react-router-dom';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireOwner?: boolean;
}

export default function ProtectedRoute({ 
  children, 
  requireOwner = false
}: ProtectedRouteProps) {
  const authStationStr = localStorage.getItem('auth_station');
  
  if (!authStationStr) {
    return <Navigate to="/login" replace />;
  }

  const authStation = JSON.parse(authStationStr);

  // If owner access is required, check station_type
  if (requireOwner && authStation.station_type !== 'owner') {
    // Redirect cashiers back to their station
    switch (authStation.station_type) {
      case 'minibar':
        return <Navigate to="/minibar" replace />;
      case 'couture':
        return <Navigate to="/couture" replace />;
      case 'studio':
        return <Navigate to="/studio" replace />;
      default:
        return <Navigate to="/login" replace />;
    }
  }

  return <>{children}</>;
}
