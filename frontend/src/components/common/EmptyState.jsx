function EmptyState({ title, message }) {
    return (
        <div className="rounded-lg border border-gray-700 bg-[#243044] p-6 text-center">
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-2 text-gray-400">{message}</p>
        </div>
    );
}

export default EmptyState;