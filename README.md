# Back gets stuck after `history.pushState` + `router.refresh()`

After a shallow `window.history.pushState` to another route followed by
`router.refresh()`, pressing Back shows the loading state forever.

## Steps

```bash
pnpm install
pnpm build && pnpm start   # also happens with `pnpm dev`
```

1. Open http://localhost:3000.
2. Click **pushState /a**.
3. Click **router.refresh()** once and wait for "A page". (A second refresh
   clears the bad state and hides the bug.)
4. Press the browser's Back button.

**Expected:** "Home page".

**Actual:** "Loading…" (`app/loading.tsx`) is shown forever. No RSC request is
sent. Calling `router.refresh()` in the stuck state recovers.

Without `app/loading.tsx`, the Back transition never finishes, so the URL
changes to `/` but "A page" stays on screen.

## Versions

| Next.js | Result |
| --- | --- |
| 15.5.31, 16.0.11, 16.1.7 | works |
| 16.1.1-canary.27 | works |
| 16.1.1-canary.28 | **stuck** (first bad version) |
| 16.2.0, 16.2.12, 16.3.0, 16.5.2 | **stuck** |
| 16.6.0-canary.23 | **stuck** |

These are production builds in Chromium. 16.5.2 and 16.6.0-canary.23 are also
stuck in dev mode, and 16.5.2 in Firefox and WebKit.

## Cause

1. `pushState` updates the URL but keeps the route tree for `/`.
2. `router.refresh()` clears the BFCache, then starts a navigation using that old
   tree, which writes new pending BFCache entries for `/`.
3. The server responds with the tree for `/a`. Because the trees don't match,
   `abortPendingCacheNode` resolves the pending `/` page data to `null`. The
   BFCache entry stays, now holding `null`.
4. Back reads that entry and counts it as a cache hit, so no request is sent.
   `LayoutRouter` suspends on `null` data until the next router update.

## Fix

The open PR [vercel/next.js#102014](https://github.com/vercel/next.js/pull/102014)
treats that `null` data as missing. With its `render-tree.ts` change applied to
the compiled 16.6.0-canary.22 package, Back works in this app.
