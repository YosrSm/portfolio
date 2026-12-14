import { PROFILE } from '../data/portfolio.data';

/** Repo URL if set in portfolio.data.ts, otherwise Yosr's GitHub profile. */
export function githubHref(url: string): string {
  return url && url.trim() ? url.trim() : PROFILE.links.github;
}
