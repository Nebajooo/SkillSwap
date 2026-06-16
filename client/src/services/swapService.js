import api from "./api";

export const swapService = {
  async createSwap(swapData) {
    const response = await api.post("/swaps", swapData);
    return response.data;
  },

  async getUserSwaps() {
    const response = await api.get("/swaps");
    return response.data;
  },

  async getSwapById(id) {
    const response = await api.get(`/swaps/${id}`);
    return response.data;
  },

  async updateSwapStatus(id, status) {
    const response = await api.put(`/swaps/${id}/status`, { status });
    return response.data;
  },

  async completeSwap(id) {
    const response = await api.put(`/swaps/${id}/complete`);
    return response.data;
  },

  async rateSwap(id, ratingData) {
    const response = await api.post(`/swaps/${id}/rate`, ratingData);
    return response.data;
  },

  async addMessage(id, text) {
    const response = await api.post(`/swaps/${id}/messages`, { text });
    return response.data;
  },
};
