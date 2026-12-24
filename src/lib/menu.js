import { linkProps } from "../data/nav.js";

const childrenOf = (entry) => entry.items ?? entry.groups?.flatMap((g) => g.items) ?? [];

export const isActive = (entry, pathname) =>
  entry.path ? linkProps(entry.path).to === pathname : childrenOf(entry).some((i) => linkProps(i.path).to === pathname);
