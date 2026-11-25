// Set by the rollup configs: true in the dev build (yarn start), false in the release build (yarn build).
// Undefined elsewhere (tests, typecheck), which counts as false.
// Unique name on purpose: a generic __DEV__ global from another plugin must not switch it on.
declare const __COVER_SLIDER_DEV__: boolean | undefined;

// DEV registers the card under a "-dev" tag, so it can run next to the released version.
export const DEV = typeof __COVER_SLIDER_DEV__ !== 'undefined' && __COVER_SLIDER_DEV__;

export const CARD_TAG = `cover-slider-card${DEV ? '-dev' : ''}`;
export const EDITOR_TAG = `cover-slider-card-editor${DEV ? '-dev' : ''}`;
