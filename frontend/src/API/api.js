import axios from "axios";
import {setupInterceptors} from "./RefreshInterceptors";
import { setupErrorInterceptors } from "./ErrorInterceptor";
const API = axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true,
    timeout:5000
});

setupInterceptors(API)
setupErrorInterceptors(API)

export default API;