import facebookIcon from '../assets/icon-facebook.svg';
import instagramIcon from '../assets/icon-instagram.svg';
import twitterIcon from '../assets/icon-twitter.svg';
import youtubeIcon from '../assets/icon-youtube.svg';

export type Platform = 'facebook' | 'twitter' | 'instagram' | 'youtube';

export interface PlatformMeta {
  readonly label: string;
  readonly icon: string;
  readonly width: number;
  readonly height: number;
}

export const PLATFORMS: Readonly<Record<Platform, PlatformMeta>> = {
  facebook: { label: 'Facebook', icon: facebookIcon, width: 20, height: 20 },
  twitter: { label: 'Twitter', icon: twitterIcon, width: 20, height: 17 },
  instagram: { label: 'Instagram', icon: instagramIcon, width: 20, height: 20 },
  youtube: { label: 'YouTube', icon: youtubeIcon, width: 20, height: 20 },
};
