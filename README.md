# iOS fixes for DSH Web

One plugin for iPhone and iPad fixes.

- **Touch scroll** keeps your place as older messages load on touch devices.
- **Top bar** prevents the top blur in the iOS Home Screen app.

## Install

1. In DSH Web, open **Plugins > Add plugin**.
2. Install `github:scriptogre/dsh-ios-fixes`.
3. Disable `dsh-touch-scroll` and `dsh-ios-blur-fix` if installed.

## Add a fix

Add one module in `components/` and register it in `client.js`.
Keep device checks and cleanup inside the component.

Rebuild the browser bundle before committing it.

```bash
pnpm run build
```
