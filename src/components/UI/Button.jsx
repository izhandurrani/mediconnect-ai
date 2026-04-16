export default function Button({ children, onClick }) {
    return (
        <button
            onClick={onClick}
            className="w-full py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition"
        >
            {children}
        </button>
    );
}