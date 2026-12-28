import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './index.css';
import { DatabaseProvider } from './db/DatabaseProvider';
import { ThemeProvider } from './components/ThemeProvider';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <BrowserRouter>
        <DatabaseProvider>
          <App />
        </DatabaseProvider>
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
);
