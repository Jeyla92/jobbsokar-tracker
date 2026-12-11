import { MotionConfig } from 'motion/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { HashRouter } from 'react-router';
import App from './App';
import { store } from './app/store';
import './styles/global.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <HashRouter>
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </HashRouter>
    </Provider>
  </StrictMode>,
);