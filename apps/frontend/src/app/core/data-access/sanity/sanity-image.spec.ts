import * as sanityClient from './client/sanity.client';
import {
  resetSanityImageCache,
  sanityImageUrl,
  setSanityImageUrlOverride,
} from './image/sanity-image';

describe('sanityImageUrl', () => {
  afterEach(() => {
    resetSanityImageCache();
    setSanityImageUrlOverride(undefined);
    sanityClient.setSanityProjectIdOverride(undefined);
  });

  it('returns null without source', () => {
    expect(sanityImageUrl(undefined)).toBeNull();
  });

  it('returns null when sanity is not configured', () => {
    sanityClient.setSanityProjectIdOverride('');
    resetSanityImageCache();
    expect(sanityImageUrl({ asset: { _ref: 'image-1' } })).toBeNull();
  });

  it('uses override when set', () => {
    setSanityImageUrlOverride(() => 'https://cdn.test/photo.jpg');
    expect(sanityImageUrl({ asset: { _ref: 'image-1' } }, 640)).toBe('https://cdn.test/photo.jpg');
  });

  it('builds url when configured', () => {
    sanityClient.setSanityProjectIdOverride('v0j1qeg6');
    resetSanityImageCache();
    const url = sanityImageUrl(
      {
        asset: { _ref: 'image-Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000-jpg' },
      },
      640,
    );
    expect(url).toContain('cdn.sanity.io');
    expect(url).toContain('w=640');
  });
});