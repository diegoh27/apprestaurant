import api from "./api";

export default {
	list: (restaurantId) => api.get("/dishes", { params: { restaurantId } }),
	get: (id) => api.get(`/dishes/${id}`),
	create: (data) => api.post("/dishes", data),
	update: (id, data) => api.put(`/dishes/${id}`, data),
	remove: (id) => api.delete(`/dishes/${id}`),
};
