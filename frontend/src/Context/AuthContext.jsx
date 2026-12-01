import React, { createContext, useContext, useState, useEffect } from 'react'
import API from "../API/api"
import Loader from '../Components/Loader/Loader';
import { toast } from 'react-toastify';
import OfflineBar from "../Components/OfflineBar/OfflineBar";
const AuthContext = createContext();

export const Authprovider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setloading] = useState(true);
    const [isNetworkError, setIsNetworkError] = useState(false);

    const chekAuth = async () => {
        try {
            const res = await API.get("/user/profile");
            if (res.status === 200 || res.status === 304) {
                if (res.data?.user) {
                    setUser(res.data.user);
                    localStorage.setItem('wasLoggedIn', 'true')
                }
                setIsNetworkError(false)
                setloading(false);
            }
        } catch (error) {
            console.log("Auth Error:", error);

            if (error.response) {
                setUser(null)
                setIsNetworkError(false)
                setloading(false)
            }
            else {
                setUser(null);
                console.log("Network fail: Keeping loader active for Retry button.");
            }
        }
    };

    useEffect(() => {
        chekAuth()
    }, [])

    const Signup = async (formdata) => {
        try {
            const res = await API.post("/auth/signup", formdata);
            setUser(res.data.user);
            return { success: true, message: res.data.message }
        } catch (error) {
            return { success: false, message: error.response?.data?.message || "Signup Failed" }
        }
    }

    const Login = async (formdata) => {
        try {
            const res = await API.post("/auth/login", formdata);
            localStorage.setItem("wasLoggedIn", "true")
            setUser(res.data.user);
            return { success: true, message: res.data.message , user:res.data.user }
        } catch (error) {
            return { success: false, message: error.response?.data?.message || "Login Failed" }
        }
    }

    const Logout = async () => {
        try {
            const res = await API.post("/auth/logout");
            localStorage.removeItem("wasLoggedIn")
            setUser(null);
            sessionStorage.setItem('justLoggedOut', 'true');
            window.location.href = "/auth/login?logout=success"
        } catch (error) {
            const errormsg = error.response?.data?.message || "Logout Failed";
            toast.error(errormsg, {
                position: 'bottom-center',
                theme: 'colored'
            })
        }
    }

    useEffect(() => {
        const handleOffline = () => setIsNetworkError(true);
        const handleOnline = () => setIsNetworkError(false); // Net theek hone par false

        // Interceptor se aane wale signals suno
        window.addEventListener('network-error', handleOffline);
        window.addEventListener('network-ok', handleOnline);

        return () => {
            window.removeEventListener('network-error', handleOffline);
            window.removeEventListener('network-ok', handleOnline);
        };
    }, []);


    return (
        <AuthContext.Provider value={{ user, loading, Logout, Signup, Login, isNetworkError, setIsNetworkError , setUser }}>
            {isNetworkError && <OfflineBar />}
            {!loading ? children : <Loader />}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);