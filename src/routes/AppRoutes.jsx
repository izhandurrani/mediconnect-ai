import { BrowserRouter, Routes, Route } from "react-router-dom";
import Signup from "../pages/Auth/Signup";
import Login from "../pages/Auth/Login";
import Home from "../pages/Home/Home";
import Symptoms from "../pages/Symptoms/Symptoms";
import Doctors from "../pages/Doctors/Doctors";
import Hospitals from "../pages/Hospitals/Hospitals";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Signup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/home" element={<Home />} />
                <Route path="/symptoms" element={<Symptoms />} />
                <Route path="/doctors" element={<Doctors />} />
                <Route path="/hospitals" element={<Hospitals />} />
            </Routes>
        </BrowserRouter>
    );
}