import type { SeoImage } from '../lib/seo/types';
export const themeColor = "#FFFBF1";

export const defaultSeoImage: SeoImage = {
  url: "/og/little-wise-kids.jpg",
  alt: "Little Wise Kids childcare in Easton, Bristol",
  width: 1200,
  height: 630,
};

export const defaultSeoConfig = {
  siteName: "Little Wise Kids",
  type: "website",
};

export const verifiedSocialLinks = {
  facebookUrl: "https://www.facebook.com/profile.php?id=100088937473803",
  instagramUrl: "https://www.instagram.com/littlewisekidsuk/",
} as const;
