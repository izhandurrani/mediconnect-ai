import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Input from "../../components/UI/Input";
import Button from "../../components/UI/Button";
import { useEffect } from "react";

export default function Signup() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [address, setAddress] = useState("");
    const [password, setPassword] = useState("");

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (user) {
            navigate("/home");
        }
    }, []);

    const handleSignup = () => {
        if (!name || !email || !address || !password) {
            alert("Fill all fields");
            return;
        }

        const user = { name, email, address, password };

        localStorage.setItem("user", JSON.stringify(user));

        navigate("/home");
    };

    return (
        <div className="h-screen flex items-center justify-center bg-gray-100">

            <div className="w-[350px] bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-4">

                {/* Header */}
                <h1 className="text-xl font-semibold text-center">
                    Create Account
                </h1>

                {/* Inputs */}
                <Input
                    label="Full Name"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <Input
                    label="Email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <Input
                    label="Address"
                    placeholder="Enter address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />

                <Input
                    label="Password"
                    type="password"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                {/* Button */}
                <Button onClick={handleSignup}>
                    Sign Up
                </Button>

                {/* Switch to Login */}
                <p className="text-center text-xs text-gray-500">
                    Already have an account?{" "}
                    <span
                        className="text-green-600 font-medium cursor-pointer"
                        onClick={() => navigate("/login")}
                    >
                        Sign in
                    </span>
                </p>

            </div>
        </div>
    );
}