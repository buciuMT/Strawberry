import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { ApiProvider } from '../../utils/api-context';
import './style.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ApiProvider>
      <App />
    </ApiProvider>
  </React.StrictMode>,
);
