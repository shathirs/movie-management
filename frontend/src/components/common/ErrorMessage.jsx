function ErrorMessage({ message }) {
    return (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-5 text-red-400">
            {message || "Something went wrong. Please try again."}
        </div>
    );
}

export default ErrorMessage;
