$port = 4173
$python = Get-Command py -ErrorAction SilentlyContinue
if (-not $python) { $python = Get-Command python -ErrorAction SilentlyContinue }
if (-not $python) { throw "Python non trovato. Installa Python per avviare la PWA locale." }

$existing = Get-NetTCPConnection -LocalPort $port -State Listen -ErrorAction SilentlyContinue
if ($existing) { throw "La porta $port è già in uso. Liberala e riavvia lo script." }

Write-Host "Launchpad PWA attiva su http://127.0.0.1:$port/"
Write-Host "Lascia aperta questa finestra PowerShell. Premi Ctrl+C per fermare il server."
& $python.Source -m http.server $port --bind 127.0.0.1 --directory $PSScriptRoot
