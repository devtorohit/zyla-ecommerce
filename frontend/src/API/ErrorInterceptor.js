let interceptorId = null
let isredirect = false
export const setupErrorInterceptors = async (axiosInstance) => {

    if (interceptorId !== null) {
        axiosInstance.interceptors.response.eject(interceptorId)
    }

    interceptorId = axiosInstance.interceptors.response.use(

        (response) => {
            if (window.location.pathname !== '/server-error') {
                isredirect = false;
            }
            window.dispatchEvent(new Event('network-ok'))
            return response
        },

        async (error) => {

            if (error.response) {
                window.dispatchEvent(new Event('network-ok'))

                if (error.response.status >= 500) {

                    if (window.location.pathname !== "/server-error" && !isredirect) {
                        isredirect = true
                        localStorage.setItem("lastLocation", window.location.pathname);
                        window.location.replace('/server-error')
                    }
                }
            }

            else if (!error.response ||
                error.code === "ECONNABORTED" ||
                error.code === "ERR_NETWORK" ||
                error.message === "Network Error" ||
                error.message.includes('timeout')
            ) {
                console.warn('network disaptching event')
                window.dispatchEvent(new Event('network-error'))
            }

            return Promise.reject(error)
        }
    )
}