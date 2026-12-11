import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import App from './App.tsx';
import { store } from './app/store';
import './styles/global.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Provider gör storen tillgänglig för ALLA komponenter inuti. */}
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
);