import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { NgxCultureSelectorComponent } from '@aniondev/ngx-culture-selector';
import { UserSettingsComponent } from './user-settings.component';

describe('UserSettingsComponent', () => {

  let fixture: ComponentFixture<UserSettingsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserSettingsComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(UserSettingsComponent);
    fixture.detectChanges();
  });

  it('is created', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('shows the settings-card with its title', () => {
    const cardTitle: HTMLElement | null = fixture.nativeElement.querySelector('mat-card-title');
    expect(cardTitle?.textContent).toContain('Settings');
  });

  it('shows the color-scheme setting with its label and toggle-button', () => {
    const label: HTMLElement | null = fixture.nativeElement.querySelector('.setting-label');
    expect(label?.textContent).toContain('Color scheme');
    const toggleButton: HTMLElement | null = fixture.nativeElement.querySelector('ngx-darkmode-toggle-button');
    expect(toggleButton).toBeTruthy();
  });

  it('shows the language setting with its label and the culture-selector which offers the cultures', () => {
    const labels: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('.setting-label'));
    expect(labels.map(label => label.textContent?.trim())).toContain('Language');
    const cultureSelector: NgxCultureSelectorComponent = fixture.debugElement.query(By.directive(NgxCultureSelectorComponent)).componentInstance;
    expect(cultureSelector.cultures().map(option => option.culture)).toEqual(['en', 'de', 'es']);
    expect(cultureSelector.selectedCulture()).toBe('en');
  });

  it('updates the selected culture when the culture-selector reports a chosen culture', () => {
    const cultureSelector: NgxCultureSelectorComponent = fixture.debugElement.query(By.directive(NgxCultureSelectorComponent)).componentInstance;

    cultureSelector.cultureSelected.emit('de');
    fixture.detectChanges();

    expect(fixture.componentInstance.selectedCulture).toBe('de');
    expect(cultureSelector.selectedCulture()).toBe('de');
  });
});
