import { doctors } from "../../data/doctors";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function Doctors() {
    const location = useLocation();
    const data = location.state;
    const navigate = useNavigate();

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            navigate("/");
        }
    }, []);
    const filteredDoctors = data
        ? doctors.filter(
            (doc) => doc.specialization === data.specialist
        )
        : doctors;
    return (

        <div className="min-h-screen bg-gray-100 p-4 flex flex-col gap-4">

            <h1 className="text-lg font-semibold">
                Available Doctors
            </h1>
            {data && (
                <div className="bg-green-100 p-3 rounded-lg text-sm">
                    Recommended Specialist: <b>{data.specialist}</b>
                </div>
            )}
            {filteredDoctors.length === 0 && (
                <p className="text-sm text-red-500">
                    No doctors available for this specialization
                </p>
            )}
            {filteredDoctors.map((doc) => (
                <div
                    key={doc.id}
                    className="bg-white p-4 rounded-xl shadow flex flex-col gap-1"
                >
                    <h2 className="font-medium">{doc.name}</h2>

                    <p className="text-sm text-gray-500">
                        {doc.specialization}
                    </p>

                    <p className="text-sm">
                        ⭐ {doc.rating} | {doc.mode}
                    </p>

                    <button className="mt-2 bg-green-600 text-white py-1 rounded-lg text-sm">
                        Book Appointment
                    </button>
                </div>
            ))}

        </div>
    );
}