import { Navigate } from "react-router-dom";
import {useAuth} from '../context/AuthContext'
import LoadingSpinner from './LoadingSpinner'

const ProtectedRoute = ({children, requiredRole}) => {
    const {user, hrProfile, loading} = useAuth();
     if(loading)  return <LoadingSpinner/>;
    if(!user || !hrProfile) return <Navigate to = "/"/>;
    if(requiredRole && hrProfile?.role !== requiredRole) return <Navigate to= "/unauthorized" />;
    return children  
}

export default ProtectedRoute
