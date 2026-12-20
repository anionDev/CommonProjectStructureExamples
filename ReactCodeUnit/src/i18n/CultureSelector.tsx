import '@material/web/select/outlined-select.js';
import '@material/web/select/select-option.js';
import type { MdOutlinedSelect } from '@material/web/select/outlined-select.js';
import { systemCultureSetting } from './culture';
import { useTranslation } from './translation-context';

/**
 * Returns the name of a culture in that culture itself (for example "Deutsch (de)"), so that a user finds the own
 * language even if the page is currently displayed in a language the user does not understand. The name comes from the
 * browser and therefore is not an in-app text which has to be translated.
 */
function getNameOfCulture(culture: string): string {
  return `${new Intl.DisplayNames([culture], { type: 'language' }).of(culture)} (${culture})`;
}

/** Lets the user choose the culture in which the in-app texts are displayed, or let it follow the browser ("system"). */
export function CultureSelector() {
  const { cultureSetting, availableCultures, selectCultureSetting, translate } = useTranslation();

  return (
    <md-outlined-select
      label={translate('culture.label')}
      value={cultureSetting}
      onchange={(event) => selectCultureSetting((event.currentTarget as MdOutlinedSelect).value)}
    >
      {[systemCultureSetting, ...availableCultures].map((culture) => (
        <md-select-option key={culture} value={culture} selected={culture === cultureSetting}>
          <div slot="headline">{culture === systemCultureSetting ? translate('culture.system') : getNameOfCulture(culture)}</div>
        </md-select-option>
      ))}
    </md-outlined-select>
  );
}
