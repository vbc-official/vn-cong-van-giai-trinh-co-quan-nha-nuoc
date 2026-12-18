<#
.SYNOPSIS
PowerShell runner for standalone skill repository vn-cong-van-giai-trinh-co-quan-nha-nuoc.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/vn-cong-van-giai-trinh-co-quan-nha-nuoc'
)

$ErrorActionPreference = 'Stop'
$SkillId = '506'
$SkillSlug = 'vn-cong-van-giai-trinh-co-quan-nha-nuoc'
$RepoUrl = 'https://github.com/vbc-official/vn-cong-van-giai-trinh-co-quan-nha-nuoc.git'

$RequiredInputs = @(
    @{ Field = 'Văn bản yêu cầu gốc'; Detail = 'Số, ký hiệu, ngày ban hành và trích yếu công văn/thông báo của cơ quan nhà nước.' },
    @{ Field = 'Nội dung cần giải trình'; Detail = 'Từng điểm vướng mắc, số liệu đối chiếu và lý do thực tế.' },
    @{ Field = 'Tài liệu chứng minh'; Detail = 'Danh mục phụ lục, hóa đơn, hợp đồng, ảnh chụp đính kèm.' }
)
$Checklist = @(
    'Công văn giải trình chuẩn thể thức NĐ 30/2020/NĐ-CP',
    'Bảng đối chiếu chi tiết từng điểm và danh mục phụ lục chứng minh'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Soạn thảo Công văn Giải trình, Phúc đáp Thanh tra, Thuế và Cơ quan Quản lý Nhà nước'
            Category = 'Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
