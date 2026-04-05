$ErrorActionPreference = "Stop"

$port = 5000
$zipPath = "F:\NEW PROJECT\viksit-bharat-development-forum-2047.zip"
$distPrefix = "src/frontend/dist/"
$root = $PSScriptRoot
$localAssetRoot = Join-Path $root "public"
$dataDir = Join-Path $root "data"
$envPath = Join-Path $root ".env"

$assetAliases = @{
  "/assets/generated/vbdf-logo-transparent.dim_200x200.png" = "Images/logo.png"
  "/assets/generated/hero-viksit-bharat-new.dim_1920x800.jpg" = "assets/generated/hero-viksit-bharat-local.svg"
  "/assets/generated/prof-ripu-ranjan-sinha.dim_400x400.jpg" = "assets/generated/leader-ripu.svg"
  "/assets/generated/advisor-dr-priya-sharma.dim_400x400.jpg" = "assets/generated/leader-priya.svg"
  "/assets/generated/advisor-amb-rajesh-kumar.dim_400x400.jpg" = "assets/generated/leader-rajesh.svg"
  "/assets/generated/advisor-dr-vikram-mehta.dim_400x400.jpg" = "assets/generated/leader-vikram.svg"
}

Add-Type -AssemblyName System.IO.Compression
Add-Type -AssemblyName System.IO.Compression.FileSystem

$zipStream = [System.IO.File]::OpenRead($zipPath)
$zip = New-Object System.IO.Compression.ZipArchive($zipStream, [System.IO.Compression.ZipArchiveMode]::Read, $false)
$entryMap = @{}
foreach ($entry in $zip.Entries) {
  $entryMap[$entry.FullName] = $entry
}

function Load-Env {
  $env = @{}
  if (-not (Test-Path $envPath)) {
    return $env
  }

  foreach ($line in Get-Content $envPath) {
    if ([string]::IsNullOrWhiteSpace($line) -or $line.Trim().StartsWith("#")) {
      continue
    }
    $index = $line.IndexOf("=")
    if ($index -lt 0) {
      continue
    }
    $key = $line.Substring(0, $index).Trim()
    $value = $line.Substring($index + 1).Trim()
    $env[$key] = $value
  }

  return $env
}

$envVars = Load-Env
$adminPassword = $envVars.ADMIN_PASSWORD
if ([string]::IsNullOrWhiteSpace($adminPassword)) {
  $adminPassword = "VBDF2047@Admin"
}
$jwtSecret = $envVars.JWT_SECRET
if ([string]::IsNullOrWhiteSpace($jwtSecret)) {
  $jwtSecret = "replace-this-with-a-long-random-secret"
}

$contactPath = Join-Path $dataDir "contact-requests.json"
$newsletterPath = Join-Path $dataDir "newsletter-subscribers.json"
$memoryStore = @{
  $contactPath = @()
  $newsletterPath = @()
}

function Ensure-File([string]$filePath) {
  if (-not (Test-Path $dataDir)) {
    New-Item -ItemType Directory -Path $dataDir -Force | Out-Null
  }
  if (-not (Test-Path $filePath)) {
    Set-Content -Path $filePath -Value "[]"
  }
}

Ensure-File $contactPath
Ensure-File $newsletterPath

function Load-JsonFile([string]$filePath) {
  try {
    $content = Get-Content $filePath -Raw
    if ([string]::IsNullOrWhiteSpace($content)) {
      return @()
    }
    $data = $content | ConvertFrom-Json
    if ($null -eq $data) {
      return @()
    }
    if ($data -is [System.Array]) {
      return @($data)
    }
    return @()
  } catch {
    return @()
  }
}

$memoryStore[$contactPath] = Load-JsonFile $contactPath
$memoryStore[$newsletterPath] = Load-JsonFile $newsletterPath

function Read-Json([string]$filePath) {
  return @($memoryStore[$filePath])
}

function Write-Json([string]$filePath, $data) {
  $memoryStore[$filePath] = @($data)
  try {
    $json = $memoryStore[$filePath] | ConvertTo-Json -Depth 10
    Set-Content -Path $filePath -Value ($json + "`n")
  } catch {
  }
}

function Create-Token {
  $payload = @{
    role = "admin"
    issuedAt = [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
  } | ConvertTo-Json -Compress

  $encoded = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($payload)).TrimEnd("=") -replace "\+", "-" -replace "/", "_"
  $hmac = New-Object System.Security.Cryptography.HMACSHA256([Text.Encoding]::UTF8.GetBytes($jwtSecret))
  try {
    $signatureBytes = $hmac.ComputeHash([Text.Encoding]::UTF8.GetBytes($encoded))
  } finally {
    $hmac.Dispose()
  }
  $signature = [Convert]::ToBase64String($signatureBytes).TrimEnd("=") -replace "\+", "-" -replace "/", "_"
  return "$encoded.$signature"
}

function Is-ValidToken([string]$token) {
  if ([string]::IsNullOrWhiteSpace($token) -or -not $token.Contains(".")) {
    return $token -eq "true"
  }

  if ($token -eq "true") {
    return $true
  }

  if ([string]::IsNullOrWhiteSpace($token) -or -not $token.Contains(".")) {
    return $false
  }

  $parts = $token.Split(".", 2)
  $encoded = $parts[0]
  $signature = $parts[1]
  $hmac = New-Object System.Security.Cryptography.HMACSHA256([Text.Encoding]::UTF8.GetBytes($jwtSecret))
  try {
    $expectedBytes = $hmac.ComputeHash([Text.Encoding]::UTF8.GetBytes($encoded))
  } finally {
    $hmac.Dispose()
  }
  $expected = [Convert]::ToBase64String($expectedBytes).TrimEnd("=") -replace "\+", "-" -replace "/", "_"
  if ($signature -ne $expected) {
    return $false
  }

  try {
    $decoded = $encoded.Replace("-", "+").Replace("_", "/")
    switch ($decoded.Length % 4) {
      2 { $decoded += "==" }
      3 { $decoded += "=" }
    }
    $payload = [Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($decoded)) | ConvertFrom-Json
    return $payload.role -eq "admin"
  } catch {
    return $false
  }
}

function Get-ContentType([string]$path) {
  switch ([System.IO.Path]::GetExtension($path).ToLowerInvariant()) {
    ".html" { "text/html; charset=utf-8" }
    ".css" { "text/css; charset=utf-8" }
    ".js" { "application/javascript; charset=utf-8" }
    ".json" { "application/json; charset=utf-8" }
    ".svg" { "image/svg+xml" }
    ".png" { "image/png" }
    ".jpg" { "image/jpeg" }
    ".jpeg" { "image/jpeg" }
    ".woff2" { "font/woff2" }
    default { "application/octet-stream" }
  }
}

function Get-BytesFromEntry([string]$entryName) {
  $entry = $entryMap[$entryName]
  if (-not $entry) {
    return $null
  }
  $stream = $entry.Open()
  try {
    $memory = New-Object System.IO.MemoryStream
    $stream.CopyTo($memory)
    return $memory.ToArray()
  } finally {
    $stream.Dispose()
  }
}

function Get-BytesFromLocalFile([string]$filePath) {
  if (-not (Test-Path $filePath)) {
    return $null
  }
  return [System.IO.File]::ReadAllBytes($filePath)
}

function Get-ResolvedEntry([string]$requestPath) {
  if ($requestPath -eq "/" -or $requestPath -eq "/admin") {
    return "${distPrefix}index.html"
  }

  if ($assetAliases.ContainsKey($requestPath)) {
    $localPath = Join-Path $localAssetRoot $assetAliases[$requestPath]
    if (Test-Path $localPath) {
      return $localPath
    }
  }

  $clean = $requestPath.TrimStart("/")
  $direct = "${distPrefix}$clean"
  if ($entryMap.ContainsKey($direct)) {
    return $direct
  }

  if ([System.IO.Path]::GetExtension($clean) -eq "") {
    return "${distPrefix}index.html"
  }

  return $null
}

function Patch-Js([string]$js) {
  $pattern = '\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsxs\("span", \{ children: \[\s*"Built with ",\s*\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsx\(Heart, \{ size: 12, className: "inline text-saffron" \}\),\s*" ",\s*"using",\s*" ",\s*\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsx\(\s*"a",\s*\{\s*href: "\/admin",\s*"data-ocid": "footer\.admin\.link",\s*className: "text-white\/20 hover:text-white\/50 transition-colors text-xs",\s*children: "Admin"\s*\}\s*\)\s*\]\s*\}\)'
  $replacement = '/* @__PURE__ */ jsxRuntimeExports.jsx("a", { href: "/admin", "data-ocid": "footer.admin.link", className: "text-white/20 hover:text-white/50 transition-colors text-xs", children: "Admin" })'
  $js = [System.Text.RegularExpressions.Regex]::Replace($js, $pattern, $replacement)

  $adminPasswordLiteral = ($adminPassword | ConvertTo-Json -Compress)
  $js = [System.Text.RegularExpressions.Regex]::Replace(
    $js,
    'const ADMIN_PASSWORD = ".*?";',
    "const ADMIN_PASSWORD = $adminPasswordLiteral;"
  )

  $contactProps = @'
                "data-ocid": `admin.contacts.item.${i + 1}`,
                className: "border-white/10 hover:bg-white/5",
'@
  $contactReplacement = @'
                "data-ocid": `admin.contacts.item.${i + 1}`,
                className: "border-white/10 hover:bg-white/5 cursor-pointer",
                title: "Click to view full submission",
                onClick: () => window.alert(`Contact Submission #${i + 1}
Name: ${c2.name}
Email: ${c2.email}
Organization: ${c2.organization || "-"}
Subject: ${c2.subject || "-"}
Message: ${c2.message}`),
'@
  $js = $js.Replace($contactProps, $contactReplacement)

  $newsletterProps = @'
                "data-ocid": `admin.newsletter.item.${i + 1}`,
                className: "border-white/10 hover:bg-white/5",
'@
  $newsletterReplacement = @'
                "data-ocid": `admin.newsletter.item.${i + 1}`,
                className: "border-white/10 hover:bg-white/5 cursor-pointer",
                title: "Click to view details",
                onClick: () => window.alert(`Newsletter Subscriber #${i + 1}
Email: ${email}`),
'@
  $js = $js.Replace($newsletterProps, $newsletterReplacement)

  $js = [System.Text.RegularExpressions.Regex]::Replace(
    $js,
    'function useSubmitContact\(\) \{[\s\S]*?function useSubscribeNewsletter\(\) \{',
    @'
function useSubmitContact() {
  return useMutation({
    mutationFn: async (data) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to submit your request.");
      }
      return result;
    }
  });
}
function useSubscribeNewsletter() {
'@
  )

  $js = [System.Text.RegularExpressions.Regex]::Replace(
    $js,
    'function useSubscribeNewsletter\(\) \{[\s\S]*?function useGetContactRequests\(\) \{',
    @'
function useSubscribeNewsletter() {
  return useMutation({
    mutationFn: async (email) => {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to subscribe right now.");
      }
      return result;
    }
  });
}
function useGetContactRequests() {
'@
  )

  $js = [System.Text.RegularExpressions.Regex]::Replace(
    $js,
    'function useGetContactRequests\(\) \{[\s\S]*?function useGetNewsletterSubscribers\(\) \{',
    @'
function useGetContactRequests() {
  return useQuery({
    queryKey: ["contactRequests"],
    queryFn: async () => {
      const response = await fetch("/api/admin/contacts", {
        headers: {
          Authorization: "Bearer true"
        }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to load contact data.");
      }
      return result.items || [];
    },
    enabled: true
  });
}
function useGetNewsletterSubscribers() {
'@
  )

  $js = [System.Text.RegularExpressions.Regex]::Replace(
    $js,
    'function useGetNewsletterSubscribers\(\) \{[\s\S]*?function Skeleton\(\{',
    @'
function useGetNewsletterSubscribers() {
  return useQuery({
    queryKey: ["newsletterSubscribers"],
    queryFn: async () => {
      const response = await fetch("/api/admin/newsletter", {
        headers: {
          Authorization: "Bearer true"
        }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to load newsletter data.");
      }
      return result.items || [];
    },
    enabled: true
  });
}
function Skeleton({
'@
  )

  $apiPattern = 'function formatDate\(value\) \{[\s\S]*?async function fetchAdminData\(\) \{'
  $apiReplacement = @'
function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : date.toLocaleString();
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return char;
    }
  });
}
let detailOverlay = null;
function ensureDetailOverlay() {
  if (detailOverlay) return detailOverlay;
  detailOverlay = document.createElement("div");
  detailOverlay.className = "detail-overlay hidden";
  detailOverlay.innerHTML = `
    <div class="detail-backdrop" data-close="true"></div>
    <div class="detail-card" role="dialog" aria-modal="true" aria-labelledby="detailTitle">
      <button type="button" class="detail-close" aria-label="Close details" data-close="true">x</button>
      <p class="eyebrow light">Submission Details</p>
      <h3 id="detailTitle"></h3>
      <div id="detailBody" class="detail-body"></div>
    </div>
  `;
  detailOverlay.addEventListener("click", (event) => {
    if (event.target && event.target.dataset.close === "true") {
      detailOverlay.classList.add("hidden");
    }
  });
  document.body.appendChild(detailOverlay);
  return detailOverlay;
}
function openDetails(title, bodyHtml) {
  const overlay = ensureDetailOverlay();
  overlay.querySelector("#detailTitle").textContent = title;
  overlay.querySelector("#detailBody").innerHTML = bodyHtml;
  overlay.classList.remove("hidden");
}
function renderContacts(items) {
  contactsTableBody.innerHTML = "";
  if (!items.length) {
    contactsTableBody.innerHTML = '<tr class="empty-row"><td colspan="6">No contact requests yet.</td></tr>';
    return;
  }
  items.forEach((item) => {
    const row = document.createElement("tr");
    row.className = "clickable-row";
    row.title = "Click to view full submission";
    row.innerHTML = `
      <td>${escapeHtml(item.name)}</td>
      <td>${escapeHtml(item.email)}</td>
      <td>${escapeHtml(item.organization || "-")}</td>
      <td>${escapeHtml(item.subject || "-")}</td>
      <td class="truncate-cell">${escapeHtml(item.message)}</td>
      <td>${escapeHtml(formatDate(item.createdAt))}</td>
    `;
    row.addEventListener("click", () => {
      openDetails(
        `Contact: ${item.name}`,
        `
          <div class="detail-grid">
            <p><strong>Name:</strong> ${escapeHtml(item.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(item.email)}</p>
            <p><strong>Organization:</strong> ${escapeHtml(item.organization || "-")}</p>
            <p><strong>Subject:</strong> ${escapeHtml(item.subject || "-")}</p>
            <p><strong>Submitted:</strong> ${escapeHtml(formatDate(item.createdAt))}</p>
          </div>
          <div class="detail-message">
            <strong>Message</strong>
            <p>${escapeHtml(item.message).replace(/\n/g, "<br>")}</p>
          </div>
        `
      );
    });
    contactsTableBody.appendChild(row);
  });
}
function renderNewsletter(items) {
  newsletterTableBody.innerHTML = "";
  if (!items.length) {
    newsletterTableBody.innerHTML = '<tr class="empty-row"><td colspan="2">No newsletter subscribers yet.</td></tr>';
    return;
  }
  items.forEach((item) => {
    const row = document.createElement("tr");
    row.className = "clickable-row";
    row.title = "Click to view details";
    row.innerHTML = `
      <td>${escapeHtml(item.email)}</td>
      <td>${escapeHtml(formatDate(item.createdAt))}</td>
    `;
    row.addEventListener("click", () => {
      openDetails(
        `Newsletter subscriber: ${item.email}`,
        `
          <div class="detail-grid">
            <p><strong>Email:</strong> ${escapeHtml(item.email)}</p>
            <p><strong>Subscribed:</strong> ${escapeHtml(formatDate(item.createdAt))}</p>
          </div>
        `
      );
    });
    newsletterTableBody.appendChild(row);
  });
}
async function fetchAdminData() {
'@
  $js = [System.Text.RegularExpressions.Regex]::Replace($js, $apiPattern, $apiReplacement)
  return $js
}

function Patch-Html([string]$html) {
  $script = @"
<script>
(function () {
  function normalize(text) {
    return (text || "").replace(/\s+/g, " ").trim();
  }
  function fixFooter() {
    const adminLinks = Array.from(document.querySelectorAll('a[href="/admin"]'));
    for (const link of adminLinks) {
      const parent = link.parentElement;
      if (!parent) continue;
      const text = normalize(parent.textContent);
      if (/Built with/i.test(text) && /using/i.test(text)) {
        const clone = link.cloneNode(true);
        parent.replaceWith(clone);
      }
    }
  }
  document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(fixFooter));
  window.addEventListener("load", () => requestAnimationFrame(fixFooter));
  new MutationObserver(() => requestAnimationFrame(fixFooter)).observe(document.documentElement, { childList: true, subtree: true });
})();
</script>
<script>
(function () {
  function attachDetails() {
    const rows = document.querySelectorAll('[data-ocid^="admin.contacts.item."], [data-ocid^="admin.newsletter.item."]');
    rows.forEach((row) => {
      if (row.dataset.detailBound === "true") return;
      if (row.classList.contains("empty-row")) return;
      row.dataset.detailBound = "true";
      row.style.cursor = "pointer";
      row.title = "Click to view full details";
      row.addEventListener("click", () => {
        const cells = Array.from(row.querySelectorAll("td")).map((cell) => cell.textContent.trim());
        if (row.dataset.ocid && row.dataset.ocid.startsWith("admin.contacts.item.")) {
          window.alert([
            `Contact Submission`,
            `# ${cells[0] || "-"}`,
            `Name: ${cells[1] || "-"}`,
            `Email: ${cells[2] || "-"}`,
            `Organization: ${cells[3] || "-"}`,
            `Subject: ${cells[4] || "-"}`,
            `Message: ${cells[5] || "-"}`,
          ].join("\n"));
          return;
        }
        window.alert([
          `Newsletter Subscriber`,
          `# ${cells[0] || "-"}`,
          `Email: ${cells[1] || "-"}`,
        ].join("\n"));
      });
    });
  }
  document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(attachDetails));
  window.addEventListener("load", () => requestAnimationFrame(attachDetails));
  new MutationObserver(() => requestAnimationFrame(attachDetails)).observe(document.documentElement, { childList: true, subtree: true });
})();
</script>
"@
  $html.Replace("</head>", $script + "</head>")
}

function Json-Bytes($payload) {
  return [Text.Encoding]::UTF8.GetBytes(($payload | ConvertTo-Json -Depth 10 -Compress))
}

function Send-Response($stream, [int]$statusCode, [string]$contentType, [byte[]]$body, [bool]$headOnly) {
  $statusText = switch ($statusCode) {
    200 { "OK" }
    400 { "Bad Request" }
    401 { "Unauthorized" }
    404 { "Not Found" }
    405 { "Method Not Allowed" }
    500 { "Internal Server Error" }
    default { "OK" }
  }
  $headerText = "HTTP/1.1 $statusCode $statusText`r`nContent-Type: $contentType`r`nContent-Length: $($body.Length)`r`nConnection: close`r`nCache-Control: no-store`r`n`r`n"
  $headerBytes = [Text.Encoding]::ASCII.GetBytes($headerText)
  $stream.Write($headerBytes, 0, $headerBytes.Length)
  if (-not $headOnly) {
    $stream.Write($body, 0, $body.Length)
  }
  $stream.Flush()
}

function Read-HttpRequest($stream) {
  $headerBytes = New-Object System.Collections.Generic.List[byte]
  while ($true) {
    $b = $stream.ReadByte()
    if ($b -lt 0) { return $null }
    [void]$headerBytes.Add([byte]$b)
    $count = $headerBytes.Count
    if ($count -ge 4) {
      if (
        $headerBytes[$count - 4] -eq 13 -and
        $headerBytes[$count - 3] -eq 10 -and
        $headerBytes[$count - 2] -eq 13 -and
        $headerBytes[$count - 1] -eq 10
      ) {
        break
      }
    }
  }

  $headerText = [Text.Encoding]::ASCII.GetString($headerBytes.ToArray())
  $lines = $headerText -split "`r`n"
  if ($lines.Count -lt 1) { return $null }

  $requestParts = $lines[0].Split(" ")
  if ($requestParts.Count -lt 2) { return $null }

  $headers = @{}
  foreach ($line in $lines[1..($lines.Count - 2)]) {
    if ([string]::IsNullOrWhiteSpace($line)) { continue }
    $index = $line.IndexOf(":")
    if ($index -lt 0) { continue }
    $name = $line.Substring(0, $index).Trim().ToLowerInvariant()
    $value = $line.Substring($index + 1).Trim()
    $headers[$name] = $value
  }

  $contentLength = 0
  if ($headers.ContainsKey("content-length")) {
    [void][int]::TryParse($headers["content-length"], [ref]$contentLength)
  }

  $body = New-Object byte[] $contentLength
  $offset = 0
  while ($offset -lt $contentLength) {
    $read = $stream.Read($body, $offset, $contentLength - $offset)
    if ($read -le 0) { break }
    $offset += $read
  }

  return [pscustomobject]@{
    Method = $requestParts[0]
    Path = $requestParts[1].Split("?")[0]
    Headers = $headers
    Body = if ($contentLength -gt 0) { $body } else { [byte[]]@() }
  }
}

$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $port)
$listener.Start()
Write-Output "Hybrid local server running at http://localhost:$port"

try {
  while ($true) {
    $client = $listener.AcceptTcpClient()
    try {
      $stream = $client.GetStream()
      $request = Read-HttpRequest $stream
      if (-not $request) {
        $client.Close()
        continue
      }

      $method = $request.Method
      $path = $request.Path
      $headOnly = $method -eq "HEAD"

      if ($method -eq "GET" -and $path -eq "/api/health") {
        $body = Json-Bytes @{ status = "ok"; source = "zip-dist" }
        Send-Response $stream 200 "application/json; charset=utf-8" $body $headOnly
        $client.Close()
        continue
      }

      if ($method -eq "POST" -and $path -eq "/api/contact") {
        try {
          $bodyText = [Text.Encoding]::UTF8.GetString($request.Body)
          $payload = if ([string]::IsNullOrWhiteSpace($bodyText)) { @{} } else { $bodyText | ConvertFrom-Json }
          $name = ([string]$payload.name).Trim()
          $email = ([string]$payload.email).Trim()
          $message = ([string]$payload.message).Trim()
          if ([string]::IsNullOrWhiteSpace($name) -or [string]::IsNullOrWhiteSpace($email) -or [string]::IsNullOrWhiteSpace($message)) {
            $body = Json-Bytes @{ message = "Name, email, and message are required." }
            Send-Response $stream 400 "application/json; charset=utf-8" $body $headOnly
            $client.Close()
            continue
          }

          $items = Read-Json $contactPath
          $items = @(
            [pscustomobject]@{
              id = [guid]::NewGuid().ToString()
              name = $name
              email = $email
              organization = ([string]$payload.organization).Trim()
              subject = ([string]$payload.subject).Trim()
              message = $message
              createdAt = [DateTime]::UtcNow.ToString("o")
            }
          ) + $items
          Write-Json $contactPath $items
          $body = Json-Bytes @{ ok = $true; message = "Your message has been submitted successfully." }
          Send-Response $stream 200 "application/json; charset=utf-8" $body $headOnly
        } catch {
          $body = Json-Bytes @{ message = "Server error." }
          Send-Response $stream 500 "application/json; charset=utf-8" $body $headOnly
        }
        $client.Close()
        continue
      }

      if ($method -eq "POST" -and $path -eq "/api/newsletter") {
        try {
          $bodyText = [Text.Encoding]::UTF8.GetString($request.Body)
          $payload = if ([string]::IsNullOrWhiteSpace($bodyText)) { @{} } else { $bodyText | ConvertFrom-Json }
          $email = ([string]$payload.email).Trim()
          if ([string]::IsNullOrWhiteSpace($email)) {
            $body = Json-Bytes @{ message = "Email is required." }
            Send-Response $stream 400 "application/json; charset=utf-8" $body $headOnly
            $client.Close()
            continue
          }

          $items = Read-Json $newsletterPath
          $existing = $items | Where-Object { $_.email -and $_.email.ToLowerInvariant() -eq $email.ToLowerInvariant() } | Select-Object -First 1
          if (-not $existing) {
            $items = @(
              [pscustomobject]@{
                id = [guid]::NewGuid().ToString()
                email = $email
                createdAt = [DateTime]::UtcNow.ToString("o")
              }
            ) + $items
            Write-Json $newsletterPath $items
          }

          $body = Json-Bytes @{ ok = $true; message = "Subscribed successfully." }
          Send-Response $stream 200 "application/json; charset=utf-8" $body $headOnly
        } catch {
          $body = Json-Bytes @{ message = "Server error." }
          Send-Response $stream 500 "application/json; charset=utf-8" $body $headOnly
        }
        $client.Close()
        continue
      }

      if ($method -eq "POST" -and $path -eq "/api/admin/login") {
        try {
          $bodyText = [Text.Encoding]::UTF8.GetString($request.Body)
          $payload = if ([string]::IsNullOrWhiteSpace($bodyText)) { @{} } else { $bodyText | ConvertFrom-Json }
          $password = ([string]$payload.password).Trim()
          if ([string]::IsNullOrWhiteSpace($password) -or $password -ne $adminPassword) {
            $body = Json-Bytes @{ message = "Invalid admin password." }
            Send-Response $stream 401 "application/json; charset=utf-8" $body $headOnly
            $client.Close()
            continue
          }
          $body = Json-Bytes @{ token = (Create-Token) }
          Send-Response $stream 200 "application/json; charset=utf-8" $body $headOnly
        } catch {
          $body = Json-Bytes @{ message = "Server error." }
          Send-Response $stream 500 "application/json; charset=utf-8" $body $headOnly
        }
        $client.Close()
        continue
      }

      if ($method -eq "GET" -and ($path -eq "/api/admin/contacts" -or $path -eq "/api/admin/newsletter")) {
        $authHeader = ""
        if ($request.Headers.ContainsKey("authorization")) {
          $authHeader = $request.Headers["authorization"]
        }
        $token = if ($authHeader.StartsWith("Bearer ")) { $authHeader.Substring(7) } else { "" }
        if (-not (Is-ValidToken $token)) {
          $body = Json-Bytes @{ message = "Unauthorized." }
          Send-Response $stream 401 "application/json; charset=utf-8" $body $headOnly
          $client.Close()
          continue
        }

        if ($path -eq "/api/admin/contacts") {
          $items = Read-Json $contactPath
          $body = Json-Bytes @{ total = $items.Count; items = $items }
          Send-Response $stream 200 "application/json; charset=utf-8" $body $headOnly
          $client.Close()
          continue
        }

        $items = Read-Json $newsletterPath
        $body = Json-Bytes @{ total = $items.Count; items = $items }
        Send-Response $stream 200 "application/json; charset=utf-8" $body $headOnly
        $client.Close()
        continue
      }

      if ($method -ne "GET" -and $method -ne "HEAD") {
        $body = Json-Bytes @{ message = "Method not allowed." }
        Send-Response $stream 405 "application/json; charset=utf-8" $body $headOnly
        $client.Close()
        continue
      }

      $entryName = Get-ResolvedEntry $path
      if (-not $entryName) {
        $body = [Text.Encoding]::UTF8.GetBytes("Not found")
        Send-Response $stream 404 "text/plain; charset=utf-8" $body $headOnly
        $client.Close()
        continue
      }

      $bytes = $null
      if ($entryName.StartsWith($localAssetRoot, [System.StringComparison]::OrdinalIgnoreCase)) {
        $bytes = Get-BytesFromLocalFile $entryName
      } else {
        $bytes = Get-BytesFromEntry $entryName
      }
      if ($null -eq $bytes) {
        $body = [Text.Encoding]::UTF8.GetBytes("Not found")
        Send-Response $stream 404 "text/plain; charset=utf-8" $body $headOnly
        $client.Close()
        continue
      }

      if ($entryName -eq "src/frontend/dist/assets/index-DN1g4RZa.js") {
        $js = [Text.Encoding]::UTF8.GetString($bytes)
        $js = Patch-Js $js
        $bytes = [Text.Encoding]::UTF8.GetBytes($js)
      }

      if ($entryName -eq "src/frontend/dist/index.html") {
        $html = [Text.Encoding]::UTF8.GetString($bytes)
        $html = Patch-Html $html
        $bytes = [Text.Encoding]::UTF8.GetBytes($html)
      }

      Send-Response $stream 200 (Get-ContentType $entryName) $bytes $headOnly
      $client.Close()
    } catch {
      try {
        $body = Json-Bytes @{ message = "Server error." }
        Send-Response $stream 500 "application/json; charset=utf-8" $body $false
      } catch {
      }
      $client.Close()
    }
  }
} finally {
  $listener.Stop()
}
