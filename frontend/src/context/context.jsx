import { createContext, useContext, useEffect, useState } from "react";
import { getProfile, logoutUser } from "../services/authService";


const AuthContext = createContext();

export const  AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchUser = async () => {
        try {
            const data = await getProfile();
            console.log("API response:", data);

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

    const logout = async () => {
      await logoutUser();
      setUserData(null);
    }
    

    useEffect(() => {
      fetchUser();
    
    }, [])

    return (
        <AuthContext.Provider value = {{ userData, setUserData , loading, fetchUser, logout}}>
            {children}
        </AuthContext.Provider>
    )
    
    
}

export const useAuth = () => useContext(AuthContext);