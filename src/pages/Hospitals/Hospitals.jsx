import { hospitals } from "../../data/hospitals";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Hospitals() {
    const location = useLocation();
    const data = location.state;
    const isEmergency = data?.emergency;
    const filteredHospitals = isEmergency
        ? hospitals.filter((h) =>
            h.facilities.includes("Emergency")
        )
        : hospitals;
    const navigate = useNavigate();

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            navigate("/");
        }
    }, []);
    return (
        <div className="min-h-screen bg-gray-50 p-5 flex flex-col gap-5">

            <h1 className="text-lg font-semibold">
                {isEmergency ? " Emergency Hospitals" : "Nearby Hospitals"}
            </h1>
            {data && (
                <div className="bg-red-100 border border-red-300 p-3 rounded-xl text-sm text-red-700">
                    🚨 {data.message || "Emergency mode activated. Showing nearest hospitals."}
                </div>
            )}
            {filteredHospitals.map((hospital) => (
                <div
                    key={hospital.id}
                    className={`p-5 rounded-2xl shadow-sm flex flex-col gap-3 transition hover:shadow-md ${isEmergency ? "bg-red-50 border border-red-200" : "bg-white"
                        }`}
                >
                    <h2 className="text-base font-semibold">
                        {hospital.name}
                    </h2>

                    <p className="text-sm text-gray-500">
                        📍 {hospital.distance} away
                    </p>

                    <p className="text-sm">
                        ⭐ {hospital.rating}
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {hospital.facilities.map((f, index) => (
                            <span
                                key={index}
                                className={`text-xs px-2 py-1 rounded-full ${isEmergency
                                    ? "bg-red-100 text-red-600"
                                    : "bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {f}
                            </span>
                        ))}
                    </div>

                    <button className="mt-2 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm transition">
                        Navigate
                    </button>
                </div>
            ))}

        </div>
    );
}