function Get-CleanTree {
  param (
    [string]$Path = ".",

    [string[]]$Exclude = @(
    "node_modules",
    ".idea",
    ".next",
    ".git",
    "coverage",
    "test-results",
    "generated",
    ".vercel",
    "public"
  ),

    [int]$Depth = 20,

    [string]$Indent = ""
  )

  try {
    $items = Get-ChildItem `
            -LiteralPath $Path `
            -Force `
            -ErrorAction Stop |
      Where-Object {
        $Exclude -notcontains $_.Name
      } |
      Sort-Object `
                @{ Expression = "PSIsContainer"; Descending = $true },
      @{ Expression = "Name"; Descending = $false }

    foreach ($item in $items) {

      Write-Output "$Indent├── $($item.Name)"

      if ($item.PSIsContainer -and $Depth -gt 0) {

        Get-CleanTree `
                    -Path $item.FullName `
                    -Exclude $Exclude `
                    -Depth ($Depth - 1) `
                    -Indent "$Indent│   "
      }
    }
  }
  catch {
    Write-Output "$Indent├── [ACCESS DENIED] $Path"
  }
}

Get-CleanTree | Out-File clean-tree.txt -Encoding utf8
