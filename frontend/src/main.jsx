import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import "remixicon/fonts/remixicon.css"
import "./assets/styles/variable.css"
import "react-toastify/dist/ReactToastify.css";
import App from './App.jsx'
import { Authprovider } from './Context/AuthContext.jsx'
import NavigationHandler from './Components/NavigationHandler/NavigationHandler.jsx';
import { Provider } from 'react-redux'
import categoryStore from './Redux/Store.js';
import { ToastContainer } from "react-toastify"
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Provider store={categoryStore}>
      <ToastContainer
        position='bottom-right'
        autoClose={5000}
        theme='colored'
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover />
      <Authprovider>
        <NavigationHandler>
          <App />
        </NavigationHandler>
      </Authprovider>
    </Provider>
  </BrowserRouter>
)

