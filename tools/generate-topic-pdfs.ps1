param(
  [string]$OutDir = (Join-Path $PSScriptRoot "..\public\reports")
)

$ErrorActionPreference = "Stop"
New-Item -ItemType Directory -Path $OutDir -Force | Out-Null

function Escape-PdfText([string]$Text) {
  return $Text.Replace("\", "\\").Replace("(", "\(").Replace(")", "\)")
}

function New-MinPdf {
  param(
    [string]$Path,
    [string]$Title,
    [string[]]$Lines
  )

  $parts = New-Object System.Collections.Generic.List[string]
  $parts.Add("BT")
  $parts.Add("/F1 22 Tf")
  $parts.Add("72 750 Td")
  $parts.Add("(" + (Escape-PdfText $Title) + ") Tj")
  $parts.Add("/F1 12 Tf")
  $parts.Add("0 -28 Td")
  foreach ($line in $Lines) {
    $parts.Add("(" + (Escape-PdfText $line) + ") Tj")
    $parts.Add("0 -18 Td")
  }
  $parts.Add("ET")

  $contentText = ($parts -join "`n") + "`n"
  $contentBytes = [System.Text.Encoding]::ASCII.GetBytes($contentText)

  $objects = @(
    "1 0 obj<</Type /Catalog /Pages 2 0 R>>endobj`n",
    "2 0 obj<</Type /Pages /Kids [3 0 R] /Count 1>>endobj`n",
    "3 0 obj<</Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources <</Font <</F1 4 0 R>>>> /Contents 5 0 R>>endobj`n",
    "4 0 obj<</Type /Font /Subtype /Type1 /BaseFont /Helvetica>>endobj`n",
    ("5 0 obj<</Length " + $contentBytes.Length + ">>stream`n" + $contentText + "endstream`nendobj`n")
  )

  $sb = New-Object System.Text.StringBuilder
  [void]$sb.Append("%PDF-1.4`n")
  $offsets = New-Object System.Collections.Generic.List[int]
  $offsets.Add(0)
  foreach ($obj in $objects) {
    $offsets.Add([System.Text.Encoding]::ASCII.GetByteCount($sb.ToString()))
    [void]$sb.Append($obj)
  }

  $xrefStart = [System.Text.Encoding]::ASCII.GetByteCount($sb.ToString())
  [void]$sb.Append("xref`n0 6`n0000000000 65535 f `n")
  for ($i = 1; $i -lt $offsets.Count; $i++) {
    [void]$sb.Append(("{0:0000000000} 00000 n`n" -f $offsets[$i]))
  }
  [void]$sb.Append("trailer<</Size 6 /Root 1 0 R>>`nstartxref`n$xrefStart`n%%EOF")

  [System.IO.File]::WriteAllBytes($Path, [System.Text.Encoding]::ASCII.GetBytes($sb.ToString()))
}

New-MinPdf (Join-Path $OutDir "au-agenda-2063.pdf") "AU Agenda 2063" @(
  "Africa 2063 is the African Union's 50-year blueprint for inclusive growth and sustainable development."
  "It is built around seven aspirations, including prosperity, integration, good governance, peace, identity, and people-driven progress."
  "The plan highlights infrastructure, industrialization, education, health, gender equality, and climate resilience."
  "The first ten-year implementation plan helps member states align national and regional priorities with continental goals."
  "Source basis: African Union Agenda 2063 official overview and priorities."
)

New-MinPdf (Join-Path $OutDir "un-sdgs-2030.pdf") "UN SDGs 2030" @(
  "The 2030 Agenda for Sustainable Development contains 17 goals and 169 targets adopted by UN Member States in 2015."
  "It aims to end poverty, protect the planet, and ensure peace and prosperity for everyone by 2030."
  "The goals cover health, education, gender equality, clean water, energy, decent work, climate action, and partnerships."
  "Goal 17 emphasizes finance, technology, trade, data, policy coherence, and international cooperation."
  "Source basis: the United Nations Sustainable Development Goals portal."
)

New-MinPdf (Join-Path $OutDir "g20-commitments.pdf") "G20 Commitments" @(
  "The G20 is a forum of the world's major economies created to strengthen international financial stability after the 1997-98 Asian financial crisis."
  "Its agenda has expanded to trade, climate change, sustainable development, health, agriculture, energy, environment, and anti-corruption."
  "The G20 supports policy coordination on global shocks and shared growth challenges."
  "Recent priorities also highlight inclusive growth, employment, debt sustainability, and a just energy transition."
  "Source basis: official G20 overview and South Africa G20 FAQ pages."
)

New-MinPdf (Join-Path $OutDir "paris-agreement.pdf") "Paris Agreement" @(
  "The Paris Agreement is a legally binding climate treaty adopted in 2015 under the UN climate framework and in force since 2016."
  "It aims to keep global warming well below 2C while pursuing efforts to limit the increase to 1.5C."
  "Countries submit and update nationally determined contributions every five years, supported by transparency and global stocktake."
  "The agreement also covers adaptation, climate finance, technology, and capacity-building."
  "Source basis: UNFCCC official Paris Agreement and climate action pages."
)
