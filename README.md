# Gruvbox DB

An opaque, coordinated Gruvbox light and dark theme for Logseq DB.

The theme covers Logseq's classic `--ls-*` variables, newer DB/shui tokens,
Radix-style color scales, sidebars, menus, dialogs, inputs, tables, code,
selection states, and DB-specific surfaces. The core palette intentionally
does not alter Logseq's structural layout or make application surfaces
transparent; the opt-in `#Border` feature does add spacing, a border, and a
raised background to tagged blocks.

![Gruvbox DB dark preview](docs/screenshots/gruvbox-db-dark.png)

![Gruvbox DB light preview](docs/screenshots/gruvbox-db-light.png)

_These are sanitized, reconstructed theme previews rather than captures of a
personal graph._

## Compatibility

- Designed and tested against Logseq 2.0.1 DB on Windows.
- DB graphs only. File graphs are intentionally unsupported.
- Includes light and dark palettes in one package and one stylesheet.
- Desktop-first. Mobile-specific visual coverage is not yet fully tested.
- The palette applies global scrollbar colors, including compatible plugin
  surfaces rendered in the host document.

## Install

Install **Gruvbox DB** from the Logseq Marketplace, then configure both
appearance slots once:

1. Set Logseq to Light and select **Gruvbox DB** in Themes.
2. Set Logseq to Dark and select **Gruvbox DB** again.
3. Return Logseq's appearance setting to System if desired.

Logseq stores custom themes independently for light and dark. After both
selections are made, manual and system appearance changes choose the
corresponding palette automatically.

## `#Border` blocks

Add exactly `#Border` to a block to give that block and its children a Gruvbox
outline and raised background. The selector matches the rendered tag name
`border` case-insensitively. It contains no graph-specific UUID and does not
match `#Bordered`, `#Unbordered`, or other partial names.

This selector depends on Logseq continuing to expose tag names through
`a.tag[data-ref]` in its DB DOM.

## Experimental Tabs bridge

Logseq's selected theme CSS cannot cross into the separate iframe used by the
[Tabs plugin](https://github.com/pengx17/logseq-plugin-tabs). This repository
therefore ships the companion stylesheet used during development under
[`integrations/logseq-tabs`](integrations/logseq-tabs/README.md).

This integration is deliberately manual and unsupported:

- it modifies files inside the installed Tabs plugin;
- a Tabs update or reinstall can overwrite it;
- it is not installed automatically by Gruvbox DB;
- it stays Gruvbox-styled even if another host theme is selected, until the
  bridge is removed or its backup is restored;
- back up the Tabs files before applying it.

See the integration README for the one-line HTML change and copy location.

## Development

Run the package checks:

```powershell
npm run check
```

Load the repository as an unpacked Logseq plugin while developing. Test both
appearance modes and select the theme once in each mode.

## Credits

The palette is inspired by
[morhetz/gruvbox](https://github.com/morhetz/gruvbox). Gruvbox DB's Logseq DB
token mapping and component coverage are maintained in this repository.

## License

[MIT](LICENSE)
