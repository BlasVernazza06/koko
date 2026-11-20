<#
.SYNOPSIS
    Genera automáticamente los videos y GIFs de demostración de terminal para Koko Web usando Charm VHS.

.DESCRIPTION
    Este script compila el binario más reciente de koko.exe en Koko-cli y ejecuta Charm VHS sobre los archivos .tape,
    generando los archivos .mp4 y .gif directamente en public/videos.

.PARAMETER Target
    Comando o video a renderizar: 'all', 'db', 'ai', 'doctor', 'init', 'stripe'. (Default: 'all')

.PARAMETER SkipBuild
    Omite la compilación de koko.exe si ya está actualizado.

.EXAMPLE
    pnpm run generate:videos
    powershell scripts/generate-videos.ps1 -Target db
    powershell scripts/generate-videos.ps1 -Target ai
    powershell scripts/generate-videos.ps1 -Target doctor
#>

[CmdletBinding()]
param (
    [ValidateSet("all", "db", "ai", "doctor", "init", "stripe")]
    [string]$Target = "all",

    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"

# Directorios de referencia
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$WebRoot = (Get-Item (Join-Path $ScriptDir "..")).FullName
$WorkspaceRoot = (Get-Item (Join-Path $WebRoot "..")).FullName
$CliRoot = Join-Path $WorkspaceRoot "Koko-cli"
$KokoWebPublicVideos = Join-Path $WebRoot "public\videos"
$TapesDir = Join-Path $CliRoot "tapes"

Write-Host "`n`e[1;36m┌──────────────────────────────────────────────────────────┐`e[0m"
Write-Host "`e[1;36m│       Koko Web · Terminal Video Generator (Charm VHS)   │`e[0m"
Write-Host "`e[1;36m└──────────────────────────────────────────────────────────┘`e[0m`n"

# 1. Verificar dependencias
Write-Host "`e[90m[1/4]`e[0m Verificando herramientas instaladas..."
$vhsCmd = Get-Command vhs -ErrorAction SilentlyContinue
if (-not $vhsCmd) {
    Write-Error "Charm VHS no está instalado o no se encuentra en el PATH. Instálalo con: winget install charmbracelet.vhs o go install github.com/charmbracelet/vhs@latest"
}
Write-Host "  `e[32m✔`e[0m VHS: $($vhsCmd.Source)"

$ffmpegCmd = Get-Command ffmpeg -ErrorAction SilentlyContinue
if (-not $ffmpegCmd) {
    Write-Error "FFmpeg no está instalado o no se encuentra en el PATH. Es requerido por VHS para generar videos MP4."
}
Write-Host "  `e[32m✔`e[0m FFmpeg: $($ffmpegCmd.Source)"

# 2. Asegurar directorio destino
if (-not (Test-Path $KokoWebPublicVideos)) {
    Write-Host "  `e[33m⚠`e[0m Creando carpeta destino: $KokoWebPublicVideos"
    New-Item -ItemType Directory -Path $KokoWebPublicVideos -Force | Out-Null
}
Write-Host "  `e[32m✔`e[0m Directorio destino: $KokoWebPublicVideos`n"

# 3. Compilar koko.exe en Koko-cli
if (-not $SkipBuild) {
    Write-Host "`e[90m[2/4]`e[0m Compilando binario de Koko CLI..."
    Push-Location $CliRoot
    try {
        go build -o koko.exe .
        Write-Host "  `e[32m✔`e[0m koko.exe compilado exitosamente con soporte para db, skills, mcp y doctor.`n"
    } finally {
        Pop-Location
    }
} else {
    Write-Host "`e[90m[2/4]`e[0m Omitiendo compilación de koko.exe (-SkipBuild activado).`n"
}

# 4. Mapear tapes a procesar
$TapeMap = @{
    "db"     = @{ File = "video-db.tape";         Desc = "koko db (Stack overview, push, migrate, studio)" }
    "ai"     = @{ File = "video-ai-mcp.tape";     Desc = "koko con MCPs y la IA (skills provisioning & mcp server)" }
    "doctor" = @{ File = "video-doctor-fix.tape"; Desc = "koko doctor con sus mejoras (5 phases & --fix)" }
    "init"   = @{ File = "video-init-saas.tape";  Desc = "koko init saas-app" }
    "stripe" = @{ File = "video-add-stripe.tape"; Desc = "koko add stripe" }
}

$SelectedKeys = if ($Target -eq "all") {
    @("db", "ai", "doctor")
} else {
    @($Target)
}

# 5. Ejecutar renderizado VHS
Write-Host "`e[90m[3/4]`e[0m Renderizando videos con Charm VHS..."

Push-Location $CliRoot
try {
    foreach ($key in $SelectedKeys) {
        $tape = $TapeMap[$key]
        $tapePath = Join-Path $TapesDir $tape.File

        if (-not (Test-Path $tapePath)) {
            Write-Warning "El archivo de tape no existe: $tapePath"
            continue
        }

        Write-Host "  `e[38;2;167;139;250m◆`e[0m Procesando `e[1m$($tape.File)`e[0m (`e[90m$($tape.Desc)`e[0m)..."
        $startTime = Get-Date

        vhs $tapePath

        $elapsed = [Math]::Round(((Get-Date) - $startTime).TotalSeconds, 1)
        Write-Host "  `e[32m✔`e[0m Completado en ${elapsed}s`n"
    }
} finally {
    Pop-Location
}

# 6. Sincronizar copias en tapes de Koko
Copy-Item -Path (Join-Path $TapesDir "*.tape") -Destination (Join-Path $WebRoot "tapes") -Force -ErrorAction SilentlyContinue

# 7. Resumen de resultados en /Koko/public/videos
Write-Host "`e[90m[4/4]`e[0m Resumen de videos generados en /Koko/public/videos:"
$videos = Get-ChildItem -Path (Join-Path $KokoWebPublicVideos "*") -Include *.mp4, *.gif -File
foreach ($v in $videos) {
    $sizeKb = [Math]::Round($v.Length / 1KB, 1)
    Write-Host ("  `e[32m✔`e[0m {0,-30} `e[90m({1} KB)`e[0m" -f $v.Name, $sizeKb)
}

Write-Host "`n`e[1;32m✨ Todos los videos fueron creados y sincronizados exitosamente en /Koko.`e[0m`n"
