import '@material/web/button/filled-button.js';
import { useState } from 'react';
import { CultureSelector } from './i18n/CultureSelector';
import { useTranslation } from './i18n/translation-context';
import { formatText } from './i18n/translator';
import { ThemeModeSwitch } from './theme/ThemeModeSwitch';

export function App() {
  const { translate } = useTranslation();
  const [clickCount, setClickCount] = useState(0);

  return (
    <>
      <header className="toolbar">
        <ThemeModeSwitch />
        <CultureSelector />
      </header>
      <main>
        <h1>{translate('app.greeting')}</h1>
        <md-filled-button onClick={() => setClickCount((previousClickCount) => previousClickCount + 1)}>
          {formatText(translate('app.click-count'), { count: clickCount })}
        </md-filled-button>
      </main>
    </>
  );
}
