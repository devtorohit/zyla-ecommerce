import { Outlet } from "react-router-dom";
import "./Main.css";

const Main = () => {
    return (
        <div className="main-content">
            <Outlet />
        </div>
    )
}

export default Main;