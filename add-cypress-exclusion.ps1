# Cypress Windows Defender Exclusion Script

Write-Host "Cypress Windows Defender istisna ekleniyor..." -ForegroundColor Green

$cypressCachePath = "$env:LOCALAPPDATA\Cypress\Cache"

try {
    Add-MpPreference -ExclusionPath $cypressCachePath
    Write-Host "Basarili! Cypress cache klasoru istisna olarak eklendi." -ForegroundColor Green
    Write-Host "Klasor: $cypressCachePath" -ForegroundColor Cyan
} catch {
    Write-Host "Hata olustu!" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Yellow
    Write-Host "Bu scripti Administrator olarak calistirmaniz gerekiyor." -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Simdi Cypress tekrar denenebilir." -ForegroundColor Cyan
