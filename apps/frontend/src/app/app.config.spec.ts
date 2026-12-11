import { appConfig } from './app.config';

describe('appConfig', () => {
  it('provides router', () => {
    const providers = appConfig.providers ?? [];
    expect(providers.length).toBeGreaterThan(0);
  });
});