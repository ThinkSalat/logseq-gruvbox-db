# Experimental Tabs bridge

This folder contains the exact Gruvbox companion CSS used with
[`pengx17/logseq-plugin-tabs`](https://github.com/pengx17/logseq-plugin-tabs).

## Read this first

This is not a normal Gruvbox DB theme feature. Tabs renders in a separate
iframe, so host theme CSS cannot style it directly.

Applying this bridge:

- modifies the installed Tabs plugin;
- can be overwritten whenever Tabs updates or is reinstalled;
- is tested only with Tabs `v1.19.4` and Logseq 2.0.1 on Windows;
- cannot detect which host theme is selected, so Tabs remains Gruvbox-styled
  after switching themes until the bridge is removed;
- should be repeated only after checking that Tabs' generated HTML structure
  has not changed.

Back up the Tabs `dist/index.html` file before applying it.

## Windows helper

From this directory:

```powershell
.\apply-tabs-bridge.ps1
```

The helper validates the expected Tabs directory, creates a timestamped backup
of `dist/index.html`, copies `gruvbox-tabs.css`, and inserts the stylesheet link
only when it is not already present.

For a different Tabs version, inspect its generated markup first. The helper
will refuse to patch it unless `-ForceUnsupportedVersion` is supplied.

## Manual installation

1. Locate the installed Tabs plugin:

   ```text
   %USERPROFILE%\.logseq\plugins\logseq-tabs
   ```

2. Copy `gruvbox-tabs.css` into its `dist` directory.
3. Add this line inside `dist/index.html` immediately before `</head>`:

   ```html
   <link rel="stylesheet" href="./gruvbox-tabs.css">
   ```

4. Reload the Tabs plugin or restart Logseq yourself.

Never assume this survives a Tabs update.
