import React from 'react';
import { Navigate } from 'react-router-dom';
import Loader from "../../Components/Loader/Loader"

const AuthGuard = ({ children }) => {
    const wasLoggedIn = localStorage.getItem('wasLoggedIn') === 'true';
    const justLoggedOut = sessionStorage.getItem('justLoggedOut') === 'true';

    // 🛡️ VISUAL LOCK: Agar user abhi logout karke back dabaya hai,
    // toh Dashboard ko block karo aur tumhara pyaara Loader dikhao!
    if (!wasLoggedIn && justLoggedOut) {
        return <Loader />; 
    }

    // Baki normal cases (Guest or Logged In) mein content smoothly dikhne do
    return children;
};

export default AuthGuard;