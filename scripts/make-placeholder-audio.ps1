# Generates a placeholder narration for one stop using the Windows speech engine.
#
# Its only job is to exercise the recorded-audio path in NarrationProvider, which
# takes precedence over text-to-speech whenever an asset exists. Replace it with
# a real reading; do not ship it.
#
#   powershell -ExecutionPolicy Bypass -File scripts/make-placeholder-audio.ps1

$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Speech

$outDir = Join-Path $PSScriptRoot '..\assets\audio'
if (-not (Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir | Out-Null }
$outFile = Join-Path $outDir 'ngo-mon.en.wav'

$story = @'
Ngo Mon was built in 1833 under Emperor Minh Mang, replacing the earlier Nam Khuyet gate. Above its stone base sits Lau Ngu Phung, the Belvedere of Five Phoenixes, five roof sections arranged like five birds with open wings. The gate has five passages: the central one reserved for the emperor alone, two flanking ones for civil and military mandarins, and two outer ones for soldiers, horses and elephants. On the thirtieth of August 1945, from this very belvedere, Emperor Bao Dai handed over the imperial seal and sword and announced his abdication, ending 143 years of the Nguyen dynasty and Vietnam's last monarchy.
'@

# 16 kHz mono is well below speech quality, and keeps a throwaway asset small.
$format = New-Object System.Speech.AudioFormat.SpeechAudioFormatInfo(16000, 'Sixteen', 'Mono')

$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer
try {
    $synth.SetOutputToWaveFile($outFile, $format)
    $synth.Speak($story)
}
finally {
    $synth.Dispose()
}

$sizeKb = [math]::Round((Get-Item $outFile).Length / 1KB)
Write-Output "Wrote $outFile ($sizeKb KB)"
