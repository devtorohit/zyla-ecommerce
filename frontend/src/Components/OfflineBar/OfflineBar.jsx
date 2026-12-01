import React from 'react'
import "./OfflineBar.css"

const OfflineBar = () => {
    return (
        <div className='offline-bar'>
            <div className="offline-content">
                <i className="ri-wifi-off-line"></i>
                <span>No internet connection. Some features may be unavailable.</span>
            </div>
        </div>
    )
}

export default OfflineBar