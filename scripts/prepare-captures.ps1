# Genera versiones de presentación de las capturas reales sin modificar los originales.
# - Acepta originales de 1366x768 o 1280x720 y normaliza a 1366x768 antes de recortar.
# - Retira la barra de marcadores del navegador (puede exponer canales personales).
# - Retira widgets/copys de mensajería que no deben mostrarse en el portafolio.
# - Retira la firma social del pie de la nueva captura de ventas de Gadu Control.
# - En las capturas de estudios jurídicos recorta además el widget flotante inferior.
# Los archivos originales de public/portfolio/*.jpg se conservan intactos.

$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$sourceDir = Join-Path $root "public\portfolio"
$outputDir = Join-Path $sourceDir "clean"
New-Item -ItemType Directory -Path $outputDir -Force | Out-Null

$codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq "image/jpeg" } |
  Select-Object -First 1
$encoderParams = [System.Drawing.Imaging.EncoderParameters]::new(1)
$encoderParams.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new(
  [System.Drawing.Imaging.Encoder]::Quality,
  [long]90
)

Get-ChildItem -LiteralPath $sourceDir -Filter "*.jpg" -File | ForEach-Object {
  $source = $_.FullName
  $image = [System.Drawing.Bitmap]::FromFile($source)
  $normalizedFrom720 = $false

  if (($image.Width -eq 1366 -and $image.Height -eq 768) -or ($image.Width -eq 1280 -and $image.Height -eq 720)) {
    if ($image.Width -eq 1280) {
      # Capturas nuevas 16:9 (1280x720): normalizar al lienzo historico 1366x768
      # antes de aplicar el recorte inferior. Asi clean/ mantiene 1366x738.
      $normalized = New-Object System.Drawing.Bitmap(1366, 768)
      $normalizeGraphics = [System.Drawing.Graphics]::FromImage($normalized)
      $normalizeGraphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
      $normalizeGraphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
      $normalizeGraphics.DrawImage($image, 0, 0, 1366, 768)
      $normalizeGraphics.Dispose()
      $image.Dispose()
      $image = $normalized
      $normalizedFrom720 = $true
    }
  } else {
    $image.Dispose()
    throw "Se esperaba 1366x768 o 1280x720 en $($_.Name)."
  }

  $cropBottom = if ($_.Name -in @("barone-web.jpg", "lagroto-web.jpg")) { 140 } else { 30 }
  $height = $image.Height - $cropBottom
  $rect = [System.Drawing.Rectangle]::new(0, 0, $image.Width, $height)
  $clean = $image.Clone($rect, $image.PixelFormat)
  $image.Dispose()

  $graphics = [System.Drawing.Graphics]::FromImage($clean)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $graphics.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

  switch ($_.Name) {
    "paula-ventas.jpg" {
      if ($normalizedFrom720) {
        # Retira la firma/handle social del pie de la captura nueva.
        $footerBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(244, 241, 232))
        $graphics.FillRectangle($footerBrush, 700, 644, 150, 24)
        $footerBrush.Dispose()
      }
    }
    "gadu-dashboard.jpg" {
      # Retira la firma de autor del pie de la aplicación.
      $footerBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(10, 16, 32))
      $graphics.FillRectangle($footerBrush, 680, 690, 230, 30)
      $footerBrush.Dispose()
    }
    "gadu-asistente.jpg" {
      # Zona inferior del panel del asistente: retira el acceso y el tip del canal de mensajería.
      $panelRect = [System.Drawing.Rectangle]::new(966, 456, 350, 94)
      $panelBrush = [System.Drawing.Drawing2D.LinearGradientBrush]::new(
        $panelRect,
        [System.Drawing.Color]::FromArgb(31, 42, 72),
        [System.Drawing.Color]::FromArgb(18, 26, 49),
        90
      )
      $graphics.FillRectangle($panelBrush, $panelRect)
      $panelBrush.Dispose()
    }
    "sorteos-home.jpg" {
      # Reemplaza la mención del canal de mensajería por una referencia neutra al comprobante.
      $brush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(0, 0, 0))
      $graphics.FillRectangle($brush, 220, 520, 460, 30)
      $brush.Dispose()

      $font = [System.Drawing.Font]::new("Consolas", 6, [System.Drawing.FontStyle]::Regular, [System.Drawing.GraphicsUnit]::Point)
      $textBrush = [System.Drawing.SolidBrush]::new([System.Drawing.Color]::FromArgb(142, 142, 142))
      $graphics.DrawString(
        "TRANSFIERE · COMPROBANTE DIGITAL · RESULTADO HASH",
        $font,
        $textBrush,
        232,
        527
      )
      $font.Dispose()
      $textBrush.Dispose()
    }
  }

  $graphics.Dispose()

  $output = Join-Path $outputDir $_.Name
  $clean.Save($output, $codec, $encoderParams)
  $clean.Dispose()
  Write-Output "clean $($_.Name)"
}

$encoderParams.Dispose()
Write-Output "Listo: $outputDir"
