import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { messages as csMessages } from './locales/cs/messages';
import { messages as enMessages } from './locales/en/messages';
import { App } from './app.tsx';

i18n.load({
  en: enMessages,
  cs: csMessages,
});
i18n.activate('en');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider i18n={i18n}>
      <App />
    </I18nProvider>
  </StrictMode>
);
