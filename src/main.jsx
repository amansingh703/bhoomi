import { StrictMode } from 'react'
import React from 'react';
import ReactDOM from 'react-dom';
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
// import ReactDOM from 'react-dom/client';



ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />

  </StrictMode>,
)
