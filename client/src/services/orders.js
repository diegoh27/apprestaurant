import api from "./api";

export default {
	create: (data) => api.post("/orders", data),
	list: (params) => api.get("/orders", { params }),
	remove: (id) => api.delete(`/orders/${id}`),
};
