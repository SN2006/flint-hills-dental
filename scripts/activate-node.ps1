$repository = Split-Path -Parent $PSScriptRoot
$nodeVersion = (Get-Content -LiteralPath (Join-Path $repository '.node-version') -Raw).Trim()
$manifest = Get-Content -LiteralPath (Join-Path $repository 'package.json') -Raw | ConvertFrom-Json
$architecture = [System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture.ToString().ToLowerInvariant()
$runtime = Join-Path $repository ".node-runtime/node-v$nodeVersion-win-$architecture"
$node = Join-Path $runtime 'node.exe'
$npm = Join-Path $runtime 'npm.cmd'
$npmCli = Join-Path $runtime 'node_modules/npm/bin/npm-cli.js'

if (!(Test-Path -LiteralPath $node -PathType Leaf) -or
    !(Test-Path -LiteralPath $npm -PathType Leaf) -or
    !(Test-Path -LiteralPath $npmCli -PathType Leaf)) {
    throw "Extract the official Node.js $nodeVersion Windows $architecture ZIP into .node-runtime. See README.md."
}

$actualNode = & $node --version
if ($LASTEXITCODE -ne 0 -or $actualNode -ne "v$nodeVersion" -or $nodeVersion -ne $manifest.engines.node) {
    throw "Expected Node.js v$nodeVersion, found '$actualNode'. Check .node-version and the extracted ZIP."
}

$actualNpm = & $node $npmCli --version
if ($LASTEXITCODE -ne 0 -or $actualNpm -ne $manifest.engines.npm) {
    throw "Expected npm $($manifest.engines.npm), found '$actualNpm'. Check the extracted ZIP."
}

if (($env:Path -split [IO.Path]::PathSeparator)[0] -ne $runtime) {
    $env:Path = $runtime + [IO.Path]::PathSeparator + $env:Path
}
Write-Output "Activated Node.js $actualNode and npm $actualNpm for this PowerShell process."
