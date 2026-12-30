@echo off
rem Creates a desktop shortcut that opens kanban.html in Chrome or Edge.
rem To use it, keep this file in the same folder as kanban.html and double-click it.
chcp 65001 >nul
set "KANBAN_SELF=%~f0"
powershell -NoProfile -Command "& ([scriptblock]::Create(([IO.File]::ReadAllText($env:KANBAN_SELF) -split '(?m)^#PS#',2)[1]))"
echo.
pause
exit /b

#PS#
[Console]::OutputEncoding = [Text.Encoding]::UTF8
$ErrorActionPreference = 'Stop'

$page = Join-Path (Split-Path $env:KANBAN_SELF) 'kanban.html'
if (-not (Test-Path -LiteralPath $page)) {
  'kanban.html was not found in this folder.'
  'Keep both files together (outside the .zip, if you downloaded one) and try again.'
  return
}

# Only Chrome and Edge let the board save straight to the file
$browser = $null
foreach ($exe in 'chrome.exe', 'msedge.exe') {
  foreach ($root in 'HKCU:', 'HKLM:') {
    $key = "$root\Software\Microsoft\Windows\CurrentVersion\App Paths\$exe"
    if (-not $browser -and (Test-Path $key)) {
      $path = "$((Get-Item $key).GetValue(''))".Trim('"')
      if ($path -and (Test-Path -LiteralPath $path)) { $browser = $path }
    }
  }
}
if (-not $browser) {
  'Neither Chrome nor Edge was found. Install one of them and try again.'
  return
}

$link = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Kanban.lnk'
$new = -not (Test-Path -LiteralPath $link)
try {
  $s = (New-Object -ComObject WScript.Shell).CreateShortcut($link)
  # Leaves alone a shortcut with the same name that belongs to something else
  if (-not $new -and $s.Arguments -notlike '*kanban.html*') {
    'There is already another shortcut called "Kanban" on the desktop.'
    'Rename it and try again.'
    return
  }
  $s.TargetPath = $browser
  $s.Arguments = '--app="' + ([Uri]$page).AbsoluteUri + '"'
  $s.WorkingDirectory = Split-Path $browser
  $icon = Join-Path (Split-Path $page) 'kanban.ico'
  if (Test-Path -LiteralPath $icon) { $s.IconLocation = "$icon,0" }
  $s.Description = 'Kanban board in Markdown'
  $s.Save()
} catch {
  "Could not create the shortcut: $($_.Exception.Message)"
  return
}
$name = if ($browser -like '*chrome.exe') { 'Chrome' } else { 'Edge' }
if ($new) { "Done: the ""Kanban"" shortcut is on your desktop and opens the board in $name." }
else { "Done: the ""Kanban"" shortcut was updated and opens the board in $name." }
'If you move kanban.html to another folder, run this file again.'
