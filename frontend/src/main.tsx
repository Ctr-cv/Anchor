import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/tokens.css';
import './styles/reset.css';
import './styles/shared.css';
import './ui/App.css';
import './ui/components/Sidebar.css';
import './ui/components/CommandPanel.css';
import './ui/components/ModuleGrid.css';
import './ui/components/ActivityPanel.css';
import { App } from './ui/App';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
