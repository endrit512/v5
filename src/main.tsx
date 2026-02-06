import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import './index.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  console.error('[Main] Root element not found');
  document.body.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100vh; background: #0f172a; color: white; font-family: system-ui;">Failed to initialize application</div>';
} else {
  try {
    createRoot(rootElement).render(
      <StrictMode>
        <ErrorBoundary>
          <App />
        </ErrorBoundary>
      </StrictMode>
    );
    console.log('[Main] Application initialized successfully');
  } catch (error) {
    console.error('[Main] Failed to render application:', error);
    rootElement.innerHTML = '<div style="display: flex; align-items: center; justify-content: center; height: 100vh; background: #0f172a; color: white; font-family: system-ui; font-size: 18px;">Application failed to load. Please refresh the page.</div>';
  }
}
