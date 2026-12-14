import { LanguageCodeHelper } from './language-code-helper';

describe('LanguageCodeHelper', () => {

  it('lists Nepali as an implemented locale', () => {
    expect(LanguageCodeHelper.implementedLocales).toContain('ne');
  });

  it('uses Nepali when it is the locale in the URL', () => {
    const originalUrl = window.location.href;
    window.history.replaceState(null, '', '/ne/home');
    try {
      expect(LanguageCodeHelper.getCurrentLocale()).toBe('ne');
    } finally {
      window.history.replaceState(null, '', originalUrl);
    }
  });

  it('uses Nepali when it is the locale stored for the user', () => {
    spyOn(localStorage, 'getItem').and.callFake(key => key === 'inatraceLocale' ? 'ne' : null);

    expect(LanguageCodeHelper.getCurrentLocale()).toBe('ne');
  });

  it('uses Nepali for a browser set to Nepali for Nepal', () => {
    spyOn(localStorage, 'getItem').and.returnValue(null);
    spyOnProperty(navigator, 'language', 'get').and.returnValue('ne-NP');

    expect(LanguageCodeHelper.getCurrentLocale()).toBe('ne');
  });
});
