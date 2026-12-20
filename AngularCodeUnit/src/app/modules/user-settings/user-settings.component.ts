import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { NgxCultureOption, NgxCultureSelectorComponent } from '@aniondev/ngx-culture-selector';
import { NgxDarkmodeToggleButtonComponent } from '@aniondev/ngx-darkmode-toggle-button';

/** Example-page which shows how settings of the user are offered. Here these are the color-scheme and the culture of the application. */
@Component({
  selector: 'app-user-settings',
  imports: [MatCardModule, NgxDarkmodeToggleButtonComponent, NgxCultureSelectorComponent],
  templateUrl: './user-settings.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './user-settings.component.scss'
})
export class UserSettingsComponent {

  /**
   * The cultures which the culture-selector offers. This list is fixed on purpose and independent of the
   * translations which the application actually contains, because it currently only serves to try out the
   * culture-selector.
   */
  cultures: NgxCultureOption[] = [
    { culture: 'en', label: 'English' },
    { culture: 'de', label: 'German' },
    { culture: 'es', label: 'Spanish' },
  ];

  /** The culture which is currently chosen. The choice is not applied to the application yet. */
  selectedCulture = 'en';

  cultureSelected(culture: string): void {
    this.selectedCulture = culture;
  }
}
