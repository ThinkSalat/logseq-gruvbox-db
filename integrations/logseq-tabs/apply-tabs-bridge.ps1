[CmdletBinding(SupportsShouldProcess)]
param(
    [string]$TabsPluginRoot = (Join-Path $env:USERPROFILE '.logseq\plugins\logseq-tabs'),
    [switch]$ForceUnsupportedVersion
)

$ErrorActionPreference = 'Stop'

$resolvedRoot = Resolve-Path -LiteralPath $TabsPluginRoot
$distPath = Join-Path $resolvedRoot.Path 'dist'
$packagePath = Join-Path $resolvedRoot.Path 'package.json'
$indexPath = Join-Path $distPath 'index.html'
$sourceCssPath = Join-Path $PSScriptRoot 'gruvbox-tabs.css'
$targetCssPath = Join-Path $distPath 'gruvbox-tabs.css'
$linkMarkup = '<link rel="stylesheet" href="./gruvbox-tabs.css">'

if (-not (Test-Path -LiteralPath $packagePath -PathType Leaf)) {
    throw "Tabs package.json was not found under: $($resolvedRoot.Path)"
}

if (-not (Test-Path -LiteralPath $indexPath -PathType Leaf)) {
    throw "Tabs dist/index.html was not found under: $($resolvedRoot.Path)"
}

if (-not (Test-Path -LiteralPath $sourceCssPath -PathType Leaf)) {
    throw "The companion stylesheet is missing: $sourceCssPath"
}

$indexContent = Get-Content -LiteralPath $indexPath -Raw
$tabsPackage = Get-Content -LiteralPath $packagePath -Raw | ConvertFrom-Json

if (($tabsPackage.name -ne 'logseq-plugin-tabs') -or ($tabsPackage.logseq.id -ne '_pengx17-logseq-tabs')) {
    throw "The target does not identify itself as pengx17's Logseq Tabs plugin."
}

if (($tabsPackage.version -ne 'v1.19.4') -and (-not $ForceUnsupportedVersion)) {
    throw "This bridge was tested only with Tabs v1.19.4; found $($tabsPackage.version). Review the integration and rerun with -ForceUnsupportedVersion only if appropriate."
}

if ($indexContent -notmatch '</head>') {
    throw 'Tabs dist/index.html does not contain </head>; its build layout may have changed.'
}

$timestamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$backupPath = "$indexPath.gruvbox-db-$timestamp.bak"

if ($PSCmdlet.ShouldProcess($indexPath, 'Back up and add the Gruvbox DB Tabs stylesheet')) {
    Copy-Item -LiteralPath $indexPath -Destination $backupPath
    Copy-Item -LiteralPath $sourceCssPath -Destination $targetCssPath -Force

    if ($indexContent -notlike "*$linkMarkup*") {
        $updatedContent = $indexContent.Replace('</head>', "  $linkMarkup`r`n</head>")
        [System.IO.File]::WriteAllText(
            $indexPath,
            $updatedContent,
            [System.Text.UTF8Encoding]::new($false)
        )
    }

    Write-Host "Tabs bridge installed. Backup: $backupPath"
    Write-Warning 'A Tabs update or reinstall can overwrite this integration.'
}
