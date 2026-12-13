import axios from "axios";

export function getErrorMessage(error: unknown): string {
    if (axios.isAxiosError(error)) {
        const message = (error.response?.data as { error?: string } | undefined)?.error;
        if (message) return message;
        if (!error.response) return "Cannot reach the server. Please check your internet connection.";
    }
    return "Something went wrong";
}