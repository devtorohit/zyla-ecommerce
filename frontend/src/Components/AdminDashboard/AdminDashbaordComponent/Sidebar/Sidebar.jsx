import React from "react";
import "./Sidebar.css";
import SidebarConfig from "./sidbarConfig";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../../../Context/AuthContext"
const Sidebar = () => {

  const { Logout } = useAuth();

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <div className="logo-box">
          <i className="ri-store-3-fill"></i>
        </div>
        <div>
          <h2>ZYLA CMS</h2>
          <p>Commerce Admin</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {SidebarConfig.map((menusection, idx) => (
          <div className="menu-section" key={idx}>
            <h5>{menusection.section}</h5>
            <ul>
              {menusection.items.map((item, idx) => (
                <li key={idx}>
                  <NavLink to={item.path} >
                    <i className={item.icon}></i>
                    <span className="menu-title">
                      {item.title}
                    </span>
                    {item.badge && (
                      <span className="soon-badge">{item.badge}</span>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <button className="admin-logout-btn" onClick={Logout}>
        Logout
      </button>
    </aside>
  );

};

export default Sidebar;