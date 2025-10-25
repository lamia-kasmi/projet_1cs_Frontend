import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
// import reportWebVitals from './reportWebVitals';
//import router 
import { BrowserRouter as Router } from 'react-router-dom';
import AccountContextProvider from './Components/AccountContext';
import { registerLicense } from '@syncfusion/ej2-base';


const licenseKey = 'Ngo9BigBOggjHTQxAR8/V1NBaF1cWmhOYVRpR2Nbe052flVDal1XVAciSV9jS3pTcEVkWXdbcHRdRGVVWA==';

registerLicense(licenseKey);
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AccountContextProvider>
    <Router>
      <React.StrictMode>
        <App />
      </React.StrictMode>
    </Router>
  </AccountContextProvider>

);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals(); 
