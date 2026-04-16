export const analyzeSymptoms = (symptoms) => {

    // CRITICAL CASE
    if (
        symptoms.includes("Chest pain") &&
        symptoms.includes("Breathing difficulty")
    ) {
        return {
            severity: "critical",
            specialist: "Cardiologist",
            message: "Possible heart issue. Immediate attention needed."
        };
    }

    // MODERATE CASE
    if (symptoms.includes("Fever")) {
        return {
            severity: "moderate",
            specialist: "General Physician",
            message: "Likely infection. Consultation recommended."
        };
    }

    // DEFAULT
    return {
        severity: "mild",
        specialist: "General Physician",
        message: "Basic checkup is sufficient."
    };
};