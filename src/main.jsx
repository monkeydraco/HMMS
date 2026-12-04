import React, { StrictMode, Component } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

class AppErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return <div style={{ padding: 32, fontFamily: 'system-ui', color: '#182b3b' }}><h1>Hostel Mess Board</h1><p>The preview hit a startup error.</p><pre style={{ whiteSpace: 'pre-wrap', color: '#b02d38' }}>{this.state.error.message}</pre><button onClick={() => window.location.reload()}>Reload preview</button></div>;
    }
    return this.props.children;
  }
}

const root = createRoot(document.getElementById('root'));
const renderBootError = (error) => {
  document.getElementById('root').innerHTML = `<div style="padding:32px;font-family:system-ui;color:#182b3b"><h1>Hostel Mess Board</h1><p>The preview could not start.</p><pre style="white-space:pre-wrap;color:#b02d38">${String(error?.message || error)}</pre></div>`;
};

import('./App.jsx').then(({ default: App }) => {
  root.render(<StrictMode><AppErrorBoundary><App /></AppErrorBoundary></StrictMode>);
}).catch(renderBootError);
