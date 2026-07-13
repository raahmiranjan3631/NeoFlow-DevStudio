$env:Path = [System.Environment]::GetEnvironmentVariable("Path","Machine") + ";" + [System.Environment]::GetEnvironmentVariable("Path","User")

$artifacts = "C:\Users\Lenovo\.gemini\antigravity-ide\brain\bd94a1cb-b5ce-475a-9e54-0cf08f49deac"
$projectDir = "d:\AntiGravity\HACKHAZARDS 26\project 2"

# Screenshots ordered to match the voice-over timeline (total must = 275s)
$slides = @(
    @{ file = "$artifacts\main_dashboard_initial_1783956595521.png"; duration = 35 },
    @{ file = "$artifacts\dashboard_state_1783956908010.png";         duration = 35 },
    @{ file = "$artifacts\after_click_center_1783956621676.png";      duration = 35 },
    @{ file = "$artifacts\final_dashboard_state_1783957282725.png";   duration = 35 },
    @{ file = "$artifacts\initial_page_load_1783960337686.png";       duration = 35 },
    @{ file = "$artifacts\after_copilot_click_1783960385245.png";     duration = 35 },
    @{ file = "$artifacts\copilot_panel_open_1783960498299.png";      duration = 30 },
    @{ file = "$artifacts\final_state_1783958779302.png";             duration = 31 }
)

$concatFile = "$projectDir\ffmpeg_concat.txt"
$lines = @()
foreach ($slide in $slides) {
    $lines += "file '$($slide.file)'"
    $lines += "duration $($slide.duration)"
}
$lastSlide = $slides[-1]
$lines += "file '$($lastSlide.file)'"

$lines | Set-Content -Path $concatFile -Encoding UTF8

Write-Host "Concat file written: $concatFile"
$total = 0; foreach ($s in $slides) { $total += $s.duration }
Write-Host "Total slide duration: $total seconds"
