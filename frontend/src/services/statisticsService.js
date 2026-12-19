import api from "./api";

// Get dashboard and movie statistics
export const getStatistics = async () => {
    const response = await api.get("/statistics");
    return response.data;
};
