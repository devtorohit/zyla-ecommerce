let isRefreshing = false;
let refreshSubscribers = [];

const subscribeTokenRefresh = (cb) => {
    refreshSubscribers.push(cb);
};

const onRefreshed = () => {
    refreshSubscribers.forEach((cb) => cb());
    refreshSubscribers = [];
};

export const setupInterceptors = (axiosInstance) => {
    axiosInstance.interceptors.response.use(
        (response) => response,
        async (error) => {
            const originalRequest = error.config;


            // 1. AUTH REFRESH LOGIC
            const isRefreshPath = originalRequest.url.includes("/auth/refresh");
            const isLoginPath = originalRequest.url.includes("/auth/login");

            if ((error.response?.status === 401 || error.response?.status === 403) && !originalRequest._retry && !isLoginPath) {

                if (isRefreshPath) {
                    isRefreshing = false;
                    refreshSubscribers = [];
                    return Promise.reject(error);
                }

                if (isRefreshing) {
                    return new Promise((resolve) => {
                        subscribeTokenRefresh(() => {
                            resolve(axiosInstance(originalRequest));
                        });
                    });
                }

                originalRequest._retry = true;
                isRefreshing = true;

                try {
                    // use axiosInstance to send cookkies automatic
                    await axiosInstance.post('/auth/refresh');
                    isRefreshing = false;
                    onRefreshed();
                    return axiosInstance(originalRequest);
                } catch (refreshError) {
                    isRefreshing = false;
                    refreshSubscribers = [];
                    const currentPath = window.location.pathname;

                    // Agar hum pehle se hi login ya signup page par hain, toh dobara window ko redirect mat karo!
                    if (currentPath.includes('/auth/login') || currentPath.includes('/auth/signup') || currentPath === '/auth') {
                        return Promise.reject(refreshError);
                    }
                    
                    if (currentPath.includes('/dashboard') || currentPath === '/') {
                        // Hum bas error reject karenge taaki AuthContext ko pata chal sake ki user logged in nahi hai (user = null)
                        return Promise.reject(refreshError);
                    }
                    window.location.href = "/auth/login?session=expired";
                    return Promise.reject(refreshError);
                }
            }

            return Promise.reject(error);
        }
    );
};