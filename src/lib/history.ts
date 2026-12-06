"use client";

// Tracks whether the visitor has a previous page *inside the app* in the
// history stack. If they do, "back" uses the browser history; if they landed
// directly (shared link, new tab), "back" goes to the gallery instead.
let depth = 0;
let nextIsReplace = false;

/** Call right before a router.replace() so it doesn't count as a new entry. */
export const markReplace = () => {
  nextIsReplace = true;
};

export const recordNavigation = () => {
  if (nextIsReplace) nextIsReplace = false;
  else depth++;
};

export const canGoBack = () => depth > 0;
