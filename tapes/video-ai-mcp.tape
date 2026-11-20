# Charm VHS Tape for Koko CLI - Video: koko con MCPs y la IA
Output ../Koko/public/videos/koko-ai-mcp.mp4
Output ../Koko/public/videos/koko-ai-mcp.gif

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
Type "$kokoBin = (Get-Item .\koko.exe).FullName; Set-Alias koko $kokoBin; Remove-Item -Recurse -Force ai-demo -ErrorAction SilentlyContinue; koko init ai-demo -f next -b hono --database postgres --orm drizzle --auth better-auth -p pnpm --git no > $null; Set-Location ai-demo; Clear-Host"
Enter
Sleep 1000ms
Show

# 1. Preview AI Skills with Dry-Run
Type "koko skills --dry-run"
Sleep 500ms
Enter
Sleep 3000ms

# 2. Provision AI Agent Skills natively into .cursor/rules
Type "koko skills --yes"
Sleep 500ms
Enter
Sleep 3500ms

# 3. Model Context Protocol (MCP) server handshake & help
Type "koko mcp --help"
Sleep 500ms
Enter
Sleep 3500ms

# Cleanup
Hide
Type "Set-Location ..; Remove-Item -Recurse -Force ai-demo -ErrorAction SilentlyContinue"
Enter
