# Charm VHS Tape for Koko CLI - Video: koko db
Output ../Koko/public/videos/koko-db.mp4
Output ../Koko/public/videos/koko-db.gif

Set Shell "powershell"
Set FontSize 14
Set FontFamily "JetBrains Mono, Fira Code, Cascadia Code, monospace"
Set Width 1120
Set Height 720
Set Padding 18
Set Theme "Catppuccin Mocha"
Set TypingSpeed 35ms

# Environment Setup
Hide
Type "$kokoBin = (Get-Item .\koko.exe).FullName; Set-Alias koko $kokoBin; Remove-Item -Recurse -Force db-demo -ErrorAction SilentlyContinue; koko init db-demo -f next -b express --database postgres --orm drizzle --auth better-auth -p pnpm --git no > $null; Set-Location db-demo; Clear-Host"
Enter
Sleep 1000ms
Show

# 1. Inspect Database Stack Overview
Type "koko db"
Sleep 500ms
Enter
Sleep 3000ms

# 2. Push Schema with Dry-Run
Type "koko db push --dry-run"
Sleep 500ms
Enter
Sleep 2500ms

# 3. Run Pending Migrations with Dry-Run
Type "koko db migrate --dry-run"
Sleep 500ms
Enter
Sleep 2500ms

# 4. Open Interactive Database Studio with Dry-Run
Type "koko db studio --dry-run"
Sleep 500ms
Enter
Sleep 3500ms

# Cleanup
Hide
Type "Set-Location ..; Remove-Item -Recurse -Force db-demo -ErrorAction SilentlyContinue"
Enter
