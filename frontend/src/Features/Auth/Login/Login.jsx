import React, { useState, useEffect } from 'react';
import API from '../../../API/api';
import './Login.css';
import AuthInput from '../../../Components/Authinput/AuthInput'
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../../Context/AuthContext';
import { toast } from 'react-toastify';
const Login = () => {

  const [form, setform] = useState({ email: "", password: "" });
  const [error, seterror] = useState({});
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setloading] = useState(false);
  const [searchparam, Setsearchparam] = useSearchParams();
  const navigate = useNavigate();
  const { Login } = useAuth();

  const validate = () => {
    const errs = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!form.email) {
      errs.email = "Email is required"
    }
    else if (!emailRegex.test(form.email)) {
      errs.email = "Invalid Email format"
    }

    // password
    if (!form.password) errs.password = "Password is required";
    seterror(errs)

    return Object.keys(errs).length === 0;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setform((prev) => ({ ...prev, [name]: value }));

    if (error[name]) {
      seterror(prev => ({ ...prev, [name]: "" }));
    }
    if (error.server) {
      seterror((prev) => ({ ...prev, server: "" }))
    }
    if (successMsg) {
      setSuccessMsg("");
    }
  }

  const handlesubmit = async (e) => {
    e.preventDefault();
    seterror({});
    setSuccessMsg("");
    if (validate()) {
      setloading(true)
      const result = await Login(form);
      if (result.success) {
        setSuccessMsg(result.message);
        setTimeout(()=>{
          if(result.user && result.user.role === "admin"){
            navigate("/admin/add-category")
          }
          else{
            navigate("/dashboard")
          }
        },100);
      }
      else {
        setloading(false);
        seterror({ server: result.message })
      }
    }
  }

  useEffect(() => {
    let urlchanged = false;

    if (searchparam.get("logout") === "success") {
      toast.success("Logout SuccessFully", {
        theme: "colored",
        position: "bottom-center"
      })
       searchparam.delete("logout")
       urlchanged = true
    }

    if (searchparam.get("session") === "expired") {
      toast.warning("Session Expired , Please Login Again", {
        theme: "colored",
        position: 'top-center'
      })
      searchparam.delete("session")
      urlchanged = true
    }
   
    if (urlchanged) {
      Setsearchparam(searchparam, { replace: true })
    }
    
  }, [searchparam, Setsearchparam])

  return (
    <div className="login-form-container">
      <div className="login-header">
        <h2>Welcome Back</h2>
        <p>Sign in to continue shopping</p>
      </div>

      <form onSubmit={handlesubmit}>
        <AuthInput
          label="Email Address"
          type="email"
          name="email"
          value={form.email}
          icon="ri-mail-line"
          onChange={handleChange}
          placeholder="example@mail.com"
          error={error.email}
        />
        <AuthInput
          label="Password"
          type="password"
          name="password"
          value={form.password}
          icon="ri-user-line"
          onChange={handleChange}
          placeholder="Enter Password"
          error={error.password}
        />
        <button type="submit" className="submit-btn">Login</button>
      </form>
      <p className="auth-footer">
        Don't have an account? <Link to="/auth/signup">Signup here</Link>
      </p>
      {successMsg && <p className='success-msg'>{successMsg}</p>}
      {error.server && <p className='error-msg-server'>{error.server}</p>}
    </div>
  );
};

export default Login;