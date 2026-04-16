import { useNavigate } from "react-router-dom";
import Logo from "../../components/UI/Logo";
import { useEffect } from "react";

export default function Home() {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            navigate("/");
        }
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-5 flex flex-col gap-6">

            {/* ✅ HEADER (Logo + Avatar) */}
            <div className="flex justify-between items-center">
                <Logo />

                <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center font-semibold">
                    {user?.name?.[0]?.toUpperCase()}
                </div>
            </div>

            {/* ✅ HERO SECTION */}
            <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-6 rounded-2xl flex flex-col gap-3">
                <h2 className="text-lg font-semibold">
                    AI Health Assistant
                </h2>

                <p className="text-sm text-green-100">
                    Describe your symptoms — our AI finds the right specialist
                </p>

                <button
                    onClick={() => navigate("/symptoms")}
                    className="mt-2 bg-white text-green-600 px-4 py-2 rounded-lg w-fit font-medium hover:scale-105 transition"
                >
                    Start Diagnosis →
                </button>
            </div>

            {/* ✅ FEATURES GRID */}
            <div className="grid grid-cols-2 gap-4">

                <div
                    onClick={() => navigate("/doctors")}
                    className="bg-white p-4 rounded-xl shadow cursor-pointer"
                >
                    <p className="font-semibold text-base">Find doctor</p>
                    <p className="text-sm text-gray-500">200+ specialists</p>
                </div>

                <div className="card cursor-pointer">
                    <p className="font-medium">My appointments</p>
                    <p className="text-sm text-gray-500">1 upcoming</p>
                </div>

                <div
                    onClick={() => navigate("/symptoms")}
                    className="bg-white p-4 rounded-xl shadow cursor-pointer"
                >
                    <p className="font-medium">Symptom check</p>
                    <p className="text-sm text-gray-500">AI-powered</p>
                </div>

                <div
                    onClick={() => navigate("/hospitals")}
                    className="bg-white p-4 rounded-xl shadow cursor-pointer"
                >
                    <p className="font-medium">Hospitals</p>
                    <p className="text-sm text-gray-500">Find nearby hospitals</p>
                </div>

            </div>

            {/* ✅ EMERGENCY */}
            <div
                onClick={() => navigate("/hospitals", { state: { emergency: true } })}
                className="border border-red-400 p-4 rounded-xl flex justify-between items-center cursor-pointer"
            >
                <div>
                    <p className="text-red-600 font-medium">Emergency SOS</p>
                    <p className="text-sm text-red-400">
                        Tap for immediate hospital routing
                    </p>
                </div>

                <span className="text-red-500 text-xl">›</span>
            </div>

        </div>
    );
}