Add-Type -AssemblyName System.Speech
$speak = New-Object System.Speech.Synthesis.SpeechSynthesizer
$speak.Rate = 0
$speak.Volume = 100
$speak.SetOutputToWaveFile("c:\Users\serha\OneDrive\Desktop\Gravity Projeleri\scale_platform - Antigravity\frontend\cypress\videos\voiceover.wav")
$speak.Speak("Starting automated test for Hospital Appointment System. Logging in as patient. Navigating to appointments page. Selecting Dr. House. Choosing date and time. Submitting appointment. Verification successful.")
$speak.Dispose()
Write-Host "Voiceover generated."
