import './theme/palettes.css';
import './styles.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { bundledTranslationFiles } from './i18n/bundled-translation-files';
import { TranslationProvider } from './i18n/TranslationProvider';

const rootElement = document.getElementById('root');
if (rootElement === null) {
  throw new Error('The element with the id "root" does not exist.');
}

createRoot(rootElement).render(
  <StrictMode>
    <TranslationProvider translationFiles={bundledTranslationFiles}>
      <App />
    </TranslationProvider>
  </StrictMode>,
);
