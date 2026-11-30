# Generate all App Icon formats and Favicons for TWS Sports Day 2026

param(
    [string]$SourceImage = "C:\Users\LOQ\.gemini\antigravity\brain\d257590f-dd15-4369-9453-af1449f1efed\.user_uploaded\media_1796024940247_5400f207.webp",
    [string]$ProjectRoot = "C:\Users\LOQ\.gemini\antigravity\scratch\tws-sports-day-2026"
)

Add-Type -AssemblyName PresentationCore, WindowsBase

if (-not (Test-Path $SourceImage)) {
    Write-Error "Source image not found: $SourceImage"
    exit 1
}

$uri = New-Object System.Uri($SourceImage)
$decoder = [System.Windows.Media.Imaging.BitmapDecoder]::Create($uri, [System.Windows.Media.Imaging.BitmapCreateOptions]::None, [System.Windows.Media.Imaging.BitmapCacheOption]::OnLoad)
$sourceFrame = $decoder.Frames[0]

function Get-ResizedBitmap($source, [int]$width, [int]$height) {
    $group = New-Object System.Windows.Media.DrawingGroup
    [System.Windows.Media.RenderOptions]::SetBitmapScalingMode($group, [System.Windows.Media.BitmapScalingMode]::HighQuality)
    $dc = $group.Open()
    $rect = New-Object System.Windows.Rect(0, 0, $width, $height)
    $dc.DrawImage($source, $rect)
    $dc.Close()
    
    $rtb = New-Object System.Windows.Media.Imaging.RenderTargetBitmap($width, $height, 96, 96, [System.Windows.Media.PixelFormats]::Pbgra32)
    $drawingVisual = New-Object System.Windows.Media.DrawingVisual
    $context = $drawingVisual.RenderOpen()
    $context.DrawDrawing($group)
    $context.Close()
    $rtb.Render($drawingVisual)
    return $rtb
}

function Save-Png($rtb, [string]$destPath) {
    $parent = Split-Path $destPath -Parent
    if (-not (Test-Path $parent)) {
        New-Item -ItemType Directory -Path $parent -Force | Out-Null
    }
    $encoder = New-Object System.Windows.Media.Imaging.PngBitmapEncoder
    $encoder.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($rtb))
    $fs = New-Object System.IO.FileStream($destPath, [System.IO.FileMode]::Create)
    $encoder.Save($fs)
    $fs.Close()
    Write-Host "  -> Saved PNG: $destPath"
}

function Get-PngBytes($rtb) {
    $encoder = New-Object System.Windows.Media.Imaging.PngBitmapEncoder
    $encoder.Frames.Add([System.Windows.Media.Imaging.BitmapFrame]::Create($rtb))
    $ms = New-Object System.IO.MemoryStream
    $encoder.Save($ms)
    $bytes = $ms.ToArray()
    $ms.Close()
    return $bytes
}

Write-Host "Generating App Icon variants from master emblem..."

# 1. High-Res PNGs for App, PWA, and Touch Icons
$sizes = @(
    @{ Name = "app-icon-1024.png"; Width = 1024; Height = 1024; Dest = "assets\images\app-icon-1024.png" },
    @{ Name = "app-icon.png";      Width = 512;  Height = 512;  Dest = "assets\images\app-icon.png" },
    @{ Name = "icon-512.png";      Width = 512;  Height = 512;  Dest = "assets\images\icon-512.png" },
    @{ Name = "icon-192.png";      Width = 192;  Height = 192;  Dest = "assets\images\icon-192.png" },
    @{ Name = "apple-touch-icon";  Width = 180;  Height = 180;  Dest = "assets\images\apple-touch-icon.png" },
    @{ Name = "favicon-48x48.png"; Width = 48;   Height = 48;   Dest = "assets\images\favicon-48x48.png" },
    @{ Name = "favicon-32x32.png"; Width = 32;   Height = 32;   Dest = "assets\images\favicon-32x32.png" },
    @{ Name = "favicon-16x16.png"; Width = 16;   Height = 16;   Dest = "assets\images\favicon-16x16.png" }
)

$rtbMap = @{}
foreach ($s in $sizes) {
    $key = "$($s.Width)x$($s.Height)"
    if (-not $rtbMap.ContainsKey($key)) {
        $rtbMap[$key] = Get-ResizedBitmap $sourceFrame $s.Width $s.Height
    }
    $dest = Join-Path $ProjectRoot $s.Dest
    Save-Png $rtbMap[$key] $dest
}

# 2. Also copy key icons to root for standard PWA / crawler discoverability
$rootCopies = @(
    @{ Source = "assets\images\app-icon.png"; Dest = "apple-touch-icon.png" },
    @{ Source = "assets\images\icon-192.png"; Dest = "icon-192.png" },
    @{ Source = "assets\images\icon-512.png"; Dest = "icon-512.png" },
    @{ Source = "assets\images\favicon-32x32.png"; Dest = "favicon.png" }
)
foreach ($rc in $rootCopies) {
    $src = Join-Path $ProjectRoot $rc.Source
    $dst = Join-Path $ProjectRoot $rc.Dest
    Copy-Item -Path $src -Destination $dst -Force
    Write-Host "  -> Copied to root: $dst"
}

# 3. Create Multi-Resolution favicon.ico (16, 32, 48, 256)
Write-Host "Creating multi-resolution favicon.ico..."
$icoSizes = @(16, 32, 48, 256)
$icoPngList = @()

foreach ($sz in $icoSizes) {
    $key = "${sz}x${sz}"
    if (-not $rtbMap.ContainsKey($key)) {
        $rtbMap[$key] = Get-ResizedBitmap $sourceFrame $sz $sz
    }
    $bytes = Get-PngBytes $rtbMap[$key]
    $icoPngList += @{ Width = $sz; Height = $sz; Bytes = $bytes }
}

function Write-IcoFile($entries, $outputPath) {
    $fs = [System.IO.File]::OpenWrite($outputPath)
    $bw = New-Object System.IO.BinaryWriter($fs)
    
    $count = $entries.Count
    # ICO Header: 00 00 (reserved), 01 00 (type = icon), count
    $bw.Write([uint16]0)
    $bw.Write([uint16]1)
    $bw.Write([uint16]$count)
    
    $offset = 6 + ($count * 16)
    foreach ($entry in $entries) {
        $w = if ($entry.Width -ge 256) { [byte]0 } else { [byte]$entry.Width }
        $h = if ($entry.Height -ge 256) { [byte]0 } else { [byte]$entry.Height }
        $len = [uint32]$entry.Bytes.Length
        
        $bw.Write($w)
        $bw.Write($h)
        $bw.Write([byte]0)   # color palette
        $bw.Write([byte]0)   # reserved
        $bw.Write([uint16]1)  # color planes
        $bw.Write([uint16]32) # bpp
        $bw.Write($len)
        $bw.Write([uint32]$offset)
        $offset += $len
    }
    
    foreach ($entry in $entries) {
        $rawBytes = [byte[]]$entry.Bytes
        $bw.Write($rawBytes, 0, $rawBytes.Length)
    }
    
    $bw.Close()
    $fs.Close()
    Write-Host "  -> Generated ICO: $outputPath ($( (Get-Item $outputPath).Length ) bytes)"
}

$rootIco = Join-Path $ProjectRoot "favicon.ico"
$assetsIco = Join-Path $ProjectRoot "assets\images\favicon.ico"
Write-IcoFile $icoPngList $rootIco
Write-IcoFile $icoPngList $assetsIco

Write-Host "All App Icons & Favicons successfully generated!"
