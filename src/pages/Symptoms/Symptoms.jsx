import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { analyzeSymptoms } from "../../services/aiService";
import { useEffect } from "react";

const symptomsList = [
    "Chest pain",
    "Breathing difficulty",
    "Fever",
    "Headache",
    "Cough"
];

export default function Symptoms() {
    const [selected, setSelected] = useState([]);

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("user"));

        if (!user) {
            navigate("/");
        }
    }, []);

    const toggleSymptom = (symptom) => {
        if (selected.includes(symptom)) {
            setSelected(selected.filter((s) => s !== symptom));
        } else {
            setSelected([...selected, symptom]);
        }
    };

    const handleAnalyze = () => {
        if (selected.length === 0) {
            alert("Select at least one symptom");
            return;
        }

        setLoading(true);

        setTimeout(() => {
            const result = analyzeSymptoms(selected);

            if (result.severity === "critical") {
                navigate("/hospitals", { state: result });
            } else {
                navigate("/doctors", { state: result });
            }
            setLoading(false);
        }, 800);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 flex flex-col gap-6">

            <h1 className="text-lg font-semibold">
                Select Your Symptoms
            </h1>

            {/* Symptom List */}
            <div className="flex flex-wrap gap-2">
                {symptomsList.map((symptom) => (
                    <div
                        key={symptom}
                        onClick={() => toggleSymptom(symptom)}
                        className={`px-3 py-2 rounded-full text-sm cursor-pointer border ${selected.includes(symptom)
                            ? "bg-green-600 text-white"
                            : "bg-white text-gray-700"
                            }`}
                    >
                        {symptom}
                    </div>
                ))}
            </div>

            {/* Button */}
            <button
                onClick={handleAnalyze}
                disabled={loading}
                className={`py-2 rounded-lg text-white ${loading ? "bg-gray-400" : "bg-green-600"
                    }`}
            >
                {loading ? "Analyzing..." : "Analyze"}
            </button>

        </div>
    );
}