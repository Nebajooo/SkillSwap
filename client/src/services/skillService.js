import api from "./api";

export const skillService = {
  async getAllSkills(filters = {}) {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/skills${params ? `?${params}` : ""}`);
    return response.data;
  },

  async getSkillById(id) {
    const response = await api.get(`/skills/${id}`);
    return response.data;
  },

  async createSkill(skillData) {
    const response = await api.post("/skills", skillData);
    return response.data;
  },

  async updateSkill(id, skillData) {
    const response = await api.put(`/skills/${id}`, skillData);
    return response.data;
  },

  async deleteSkill(id) {
    const response = await api.delete(`/skills/${id}`);
    return response.data;
  },

  async getSkillsByUser(userId) {
    const response = await api.get(`/skills/user/${userId}`);
    return response.data;
  },
};
