import { createRoot } from 'react-dom/client'
import './index.css'
import App from './ParentController.jsx' 
import { BrowserRouter } from 'react-router-dom'
import { store } from './Redux_Toolkit/Store.js';
import { Provider } from 'react-redux';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={store}>
    <App />
  </Provider>
  </BrowserRouter>
  
)
