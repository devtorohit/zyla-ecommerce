import {Children, useEffect} from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../../Context/AuthContext'

const NavigationHandler = ({children}) => {
  
    const {setUser} = useAuth();
    const location = useLocation();

    useEffect(()=>{

        const handlecorssTabSync = (e)=>{
            if(e.key === "wasLoggedIn" && e.newValue !== "true"){
                if(setUser) setUser(null);
                window.location.href = "/auth/login/?session=expired"
            }
        }
        window.addEventListener("storage" , handlecorssTabSync)
    },[setUser])

    useEffect(()=>{
        const wasLoggedIn = localStorage.getItem("wasLoggedIn") === "true"
        const justLoggedOut = sessionStorage.getItem("justLoggedOut") === "true"

        if(location.pathname === "/dashboard" && !wasLoggedIn && justLoggedOut){
            sessionStorage.removeItem("justLoggedOut")
            window.location.href = "/auth/login?session=expired"
        }
    },[location.pathname])

    return children

}

export default NavigationHandler