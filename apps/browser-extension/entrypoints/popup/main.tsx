import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import { ApiProvider } from '../../utils/api-context';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import './style.css';

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <ApiProvider>
        <App />
      </ApiProvider>
    </QueryClientProvider>
  </React.StrictMode>,
);
