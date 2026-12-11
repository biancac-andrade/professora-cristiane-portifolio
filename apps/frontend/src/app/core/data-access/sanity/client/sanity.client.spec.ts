import {
  createSanityClient,
  isSanityConfigured,
  setSanityClientFactoryOverride,
  setSanityProjectIdOverride,
} from './sanity.client';

describe('sanity.client', () => {
  afterEach(() => {
    setSanityProjectIdOverride(undefined);
    setSanityClientFactoryOverride(undefined);
  });

  it('uses environment project id when override is unset', () => {
    setSanityProjectIdOverride(undefined);
    expect(isSanityConfigured()).toBeTrue();
    const client = createSanityClient();
    expect(typeof client.fetch).toBe('function');
  });

  it('detects configured project id', () => {
    setSanityProjectIdOverride('abc123');
    expect(isSanityConfigured()).toBeTrue();
  });

  it('rejects placeholder project id', () => {
    setSanityProjectIdOverride('seu-project-id');
    expect(isSanityConfigured()).toBeFalse();
  });

  it('rejects empty project id', () => {
    setSanityProjectIdOverride('   ');
    expect(isSanityConfigured()).toBeFalse();
  });

  it('creates sanity client via factory override', () => {
    const mockClient = { fetch: jasmine.createSpy() };
    setSanityClientFactoryOverride(() => mockClient as never);
    expect(createSanityClient()).toBe(mockClient as never);
  });

  it('creates real sanity client when configured', () => {
    setSanityProjectIdOverride('abc123');
    const client = createSanityClient();
    expect(typeof client.fetch).toBe('function');
  });
});