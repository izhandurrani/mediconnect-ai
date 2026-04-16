import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/UI/Input";
import Button from "../../components/UI/Button";
import { useEffect } from "react";



export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {
            navigate("/home");
        }
    }, []);
    const handleLogin = () => {
        if (!email || !password) {
            alert("Enter all fields");
            return;
        }

        // Fake auth
        const user = { email };
        localStorage.setItem("user", JSON.stringify(user));

        navigate("/home");
    };

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">

            <div className="w-[350px] bg-white p-6 rounded-xl shadow-sm flex flex-col gap-4">

                <h1 className="text-xl font-semibold text-center">
                    MediConnect Login
                </h1>

                <Input
                    label="Email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Input
                    label="Password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <Button onClick={handleLogin}>
                    Sign In
                </Button>
                <p className="text-sm text-center">
                    Don’t have an account?{" "}
                    <span
                        className="text-green-600 cursor-pointer"
                        onClick={() => navigate("/")}
                    >
                        Sign up
                    </span>
                </p>
            </div>

        </div>
    );
}