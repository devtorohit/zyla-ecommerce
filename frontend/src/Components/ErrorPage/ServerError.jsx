import React from "react";
import "./ServerError.css";

const ServerError = () => {
    const handleRetry = () => {
        // Pata karo user kahan tha, agar kuch nahi mila toh dashboard
        const retryPath = localStorage.getItem("lastLocation") || "/dashboard";
        
        // Storage saaf karo
        localStorage.removeItem("lastLocation");
        
        // Hard refresh - Ye app ko zero se start karega, memory leaks khatam
        window.location.href = retryPath;
    };

    return (
        <div className="server-error-container">
            <div className="server-error-card">
                <div className="error-icon">
                    <i className="ri-error-warning-line"></i>
                </div>
                <h1>500</h1>
                <h2>Internal Server Error</h2>
                <p>
                    Oops! Something went wrong on our server.
                    Please try again after some time.
                </p>
                <button className="retry-btn" onClick={handleRetry}>
                    <i className="ri-refresh-line"></i>
                    Retry Again
                </button>
            </div>
        </div>
    );
};

export default ServerError;