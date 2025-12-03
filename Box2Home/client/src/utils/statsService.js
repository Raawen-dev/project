import axios from 'axios';

const API = 'http://localhost:5000/api/stats';

export const getCollaborateurStats = () => axios.get(`${API}/admin/kpi/collaborateurs`);
export const getPackagesSuccess = () => axios.get(`${API}/admin/kpi/packages-success`);
export const getProductCount = () => axios.get(`${API}/collab/kpi/products`);
export const getPackageStatus = () => axios.get(`${API}/collab/kpi/package-status`);
