import { createContext, useContext, useEffect, useState } from "react";
import { getProfile, logoutUser } from "../services/authService";
import { useLocation } from "react-router-dom";

const AuthContext = createContext();

export const  AuthProvider = ({ children }) => {
     const location = useLocation();
     const [userData, setUserData] = useState(null);
     const [loading, setLoading] = useState(true);

    

    const fetchUser = async () => {
        try {
            const data = await getProfile();
            setUserData(data);
        } catch (error) {
            if (error.response?.status === 401) {
                
            setUserData(null);
        } else {
            console.log("Profile fetch error:", error);
        }
        }
        finally{
            setLoading(false);
        }
    }
    useEffect(() => {
        if (location.pathname === "/" || location.pathname === "/register") {
            setLoading(false);
            return;
        }

        fetchUser();
    }, [location.pathname]);

    const logout = async () => {
      await logoutUser();
      setUserData(null);
    }
    



    return (
        <AuthContext.Provider value = {{ userData, setUserData , loading, fetchUser, logout}}>
            {children}
        </AuthContext.Provider>
    )
    
    
}

export const useAuth = () => useContext(AuthContext);