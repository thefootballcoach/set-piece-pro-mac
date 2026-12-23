# Set Piece Pro for Mac

This is a downloadable macOS desktop client for the existing Set Piece Pro app. It opens the published Set Piece Pro workspace in a native Mac window and uses the same Clerk account, account subscription status, and cloud-synced Personal work as iPhone and iPad. It requires an internet connection. Purchases and restores remain in the iOS app; an active account subscription is recognised on Mac.

The app loads `https://set-piece-coach-1.replit.app/mobile/`. Web app updates appear in the Mac client after the Replit app is published; the Mac package only needs a new release when its desktop shell changes.

## Build locally on macOS

Install Node.js 24 and pnpm 10.26.1 on a Mac, then run:

```sh
pnpm install
pnpm run check
pnpm run dist:mac
```

The DMG and ZIP files are written to `release/`. Use `dist:mac:arm64` for Apple silicon or `dist:mac:x64` for Intel.

## GitHub downloads

The `Build Mac downloads` GitHub Actions workflow builds Apple silicon and Intel installers. Run it manually for test artifacts. Push a tag named `set-piece-pro-v*` to build the installers and attach them to a GitHub Release.

This repository is private. Only invited collaborators can download its releases; invite testers or change the repository visibility if you want broader distribution.

These first installers are unsigned. macOS Gatekeeper may prevent opening them until the user control-clicks the app and chooses **Open**. A trusted customer installer needs an Apple Developer ID Application certificate and Apple notarization configured as GitHub Actions secrets. Do not add those credentials to the repository or source code.

## Account data and access

- The Mac client uses the existing Set Piece Pro account; it does not create a separate login.
- Personal routines, squads, match packs, settings, and images sync privately to that account. Club workspaces remain separate.
- If both devices edit the same Personal workspace offline, the app keeps local work and asks which copy to keep before resolving the conflict.
- App access is checked by the Set Piece Pro server against the account’s current subscription and administrator status. The Mac client does not sell subscriptions.
