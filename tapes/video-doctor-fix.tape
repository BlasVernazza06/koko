# Charm VHS Tape for Koko CLI - Video: koko doctor con sus mejoras
Output ../Koko/public/videos/koko-doctor-fix.mp4
Output ../Koko/public/videos/koko-doctor-fix.gif

Set Shell "powershell"
Set FontSize 13
Set FontFamily "JetBrains Mono, Fira Code, Cascadia Code, monospace"
Set Width 1120
Set Height 740
Set Padding 16
Set Theme "Catppuccin Mocha"
Set TypingSpeed 35ms

# Environment Setup
Hide
Type "$kokoBin = (Get-Item .\koko.exe).FullName; Set-Alias koko $kokoBin; Remove-Item -Recurse -Force doctor-demo -ErrorAction SilentlyContinue; koko init doctor-demo -f next -b express --database postgres --orm drizzle --auth better-auth -p npm --git no > $null; Set-Location doctor-demo; Clear-Host"
Enter
Sleep 1000ms
Show

# 1. Run Complete 5-Phase Health Diagnostics
Type "koko doctor"
Sleep 500ms
Enter
Sleep 4000ms

# 2. Automatically Reconcile Manifest & Environment with --fix
Type "koko doctor --fix"
Sleep 500ms
Enter
Sleep 3500ms

# 3. Verify Synchronized Manifest
Type "Get-Content koko.config.json -Head 16"
Sleep 500ms
Enter
Sleep 3500ms

# Cleanup
Hide
Type "Set-Location ..; Remove-Item -Recurse -Force doctor-demo -ErrorAction SilentlyContinue"
Enter
