import { AlertCircle } from "lucide-react";

function ErrorMessage({
    message = "Something went wrong. Please try again.",
    onRetry
}) {
    return (
        <div
            role="alert"
            className="flex flex-col items-center justify-center rounded-xl border border-red-500/30 bg-red-500/10 px-6 py-10 text-center"
        >

            <AlertCircle
                size={40}
                className="mb-4 text-red-400"
            />

            <h2 className="text-lg font-semibold text-white">
                Something went wrong
            </h2>

            <p className="mt-2 max-w-md text-sm text-red-300">
                {message}
            </p>

            {onRetry && (
                <button
                    type="button"
                    onClick={onRetry}
                    className="mt-5 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white transition hover:bg-red-700"
                >
                    Try Again
                </button>
            )}

        </div>
    );
}

export default ErrorMessage;
