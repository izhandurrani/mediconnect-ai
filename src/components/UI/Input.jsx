export default function Input({ label, type = "text", placeholder, value, onChange }) {
    return (
        <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500">{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                className="px-3 py-2 rounded-lg border border-gray-300 focus:border-green-600 outline-none text-sm"
            />
        </div>
    );
}