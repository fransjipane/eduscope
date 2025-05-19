import axios from "axios";

const myAxios = axios.create({
  baseURL: `${import.meta.env.VITE_API_BASE_URL}/api`,
  withCredentials: true,
  withXSRFToken: true,
})

export { myAxios }
