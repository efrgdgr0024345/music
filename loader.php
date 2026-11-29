<?php
declare(strict_types=1);

/**
 * Bandwidth cPanel installer.
 * Upload this file to a dedicated Bandwidth directory, then open it over HTTPS.
 * The owner checks and installs a GitHub revision from this page.
 */
const BW_REPO = 'efrgdgr0024345/music';
const BW_PREVIEW = 'bandwidth-preview';
const BW_CHECK = 'bandwidth-site';
const BW_VERSION = '0.1.1';
const BW_LIMIT = 8 * 1024 * 1024;
const BW_REQUIRED = ['index.html', 'assets/site.css', 'assets/app.js', 'assets/catalogue.js'];

final class BandwidthInstallerError extends RuntimeException {}

function bwRequest(string $url, int $limit): string
{
    $body = '';
    $connection = curl_init($url);
    if ($connection === false) {
        throw new BandwidthInstallerError('Could not connect to GitHub.');
    }

    curl_setopt_array($connection, [
        CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
        CURLOPT_FOLLOWLOCATION => false,
        CURLOPT_SSL_VERIFYPEER => true,
        CURLOPT_SSL_VERIFYHOST => 2,
        CURLOPT_CONNECTTIMEOUT => 6,
        CURLOPT_TIMEOUT => 20,
        CURLOPT_USERAGENT => 'Bandwidth-cPanel/' . BW_VERSION,
        CURLOPT_HTTPHEADER => ['Cache-Control: no-cache'],
        CURLOPT_WRITEFUNCTION => static function ($handle, string $chunk) use (&$body, $limit): int {
            if (strlen($body) + strlen($chunk) > $limit) {
                return 0;
            }
            $body .= $chunk;
            return strlen($chunk);
        },
    ]);
    $ok = curl_exec($connection);
    $status = (int) curl_getinfo($connection, CURLINFO_RESPONSE_CODE);
    if ($ok !== true || $status !== 200) {
        $detail = $status > 0 ? " (HTTP $status)" : '';
        throw new BandwidthInstallerError("GitHub could not supply the checked release$detail. Try again shortly.");
    }
    return $body;
}

function bwJson(string $text): array
{
    $decoded = json_decode($text, true, 24, JSON_THROW_ON_ERROR);
    if (!is_array($decoded)) {
        throw new BandwidthInstallerError('The release or installer data could not be read.');
    }
    return $decoded;
}

function bwSha(mixed $value): string
{
    if (!is_string($value) || !preg_match('/\A[a-f0-9]{40}\z/', $value)) {
        throw new BandwidthInstallerError('GitHub did not return a valid commit.');
    }
    return $value;
}

function bwBranchCheck(string $branch, callable $request): array
{
    $api = 'https://api.github.com/repos/' . BW_REPO;
    $ref = bwJson($request("$api/git/ref/heads/$branch", 131072));
    $sha = bwSha($ref['object']['sha'] ?? null);
    $result = bwJson($request("$api/commits/$sha/check-runs?check_name=" . BW_CHECK, 1048576));
    if (!is_array($result['check_runs'] ?? null)) {
        throw new BandwidthInstallerError('GitHub did not return release check results.');
    }

    $status = 'missing';
    foreach ($result['check_runs'] as $check) {
        if (($check['name'] ?? '') !== BW_CHECK
            || ($check['head_sha'] ?? '') !== $sha
            || ($check['app']['slug'] ?? '') !== 'github-actions') {
            continue;
        }
        if (($check['status'] ?? '') === 'completed' && ($check['conclusion'] ?? '') === 'success') {
            return ['sha' => $sha, 'branch' => $branch, 'check' => 'passed'];
        }
        $status = 'waiting';
        break;
    }
    return ['sha' => $sha, 'branch' => $branch, 'check' => $status];
}

function bwCheckedRelease(callable $request, ?array $active): array
{
    $release = bwBranchCheck('main', $request);
    // Before the first merge, the reviewed preview branch can supply the initial install.
    if ($release['check'] === 'missing' && ($active['branch'] ?? '') !== 'main') {
        $release = bwBranchCheck(BW_PREVIEW, $request);
    }
    if ($release['check'] !== 'passed') {
        throw new BandwidthInstallerError('The latest GitHub commit is waiting for a passing Bandwidth site check.');
    }
    return $release;
}

function bwFile(string $path, int $limit): string
{
    if (is_link($path) || !is_file($path)) {
        throw new BandwidthInstallerError('A required installer or release file could not be read safely.');
    }
    $bytes = file_get_contents($path, false, null, 0, $limit + 1);
    if (!is_string($bytes) || strlen($bytes) > $limit) {
        throw new BandwidthInstallerError('A required file could not be read within the size limit.');
    }
    return $bytes;
}

function bwArchiveFile(ZipArchive $zip, string $path, int $limit): string
{
    $entry = $zip->statName($path);
    if ($entry === false || $entry['size'] > $limit) {
        throw new BandwidthInstallerError('A checked release file is missing or exceeds its size limit.');
    }
    $bytes = $zip->getFromIndex($entry['index']);
    if (!is_string($bytes) || strlen($bytes) !== $entry['size']) {
        throw new BandwidthInstallerError('A checked release file could not be read.');
    }
    return $bytes;
}

function bwSiteFile(string $path): bool
{
    return in_array($path, ['index.html', 'why-choice-matters.html'], true)
        || preg_match('/\Aassets\/[a-z0-9][a-z0-9.-]*\.(css|js|webp|svg|woff2|txt|zip)\z/', $path) === 1
        || preg_match('/\Aartists\/[a-z0-9][a-z0-9-]{0,49}\/(index\.html|manifest\.json|cover\.webp|track\.mp3)\z/', $path) === 1;
}

function bwVerifyDigest(mixed $digest, string $bytes): void
{
    if (!is_string($digest) || !preg_match('/\A[a-f0-9]{64}\z/', $digest)
        || !hash_equals($digest, hash('sha256', $bytes))) {
        throw new BandwidthInstallerError('A release file failed its integrity check.');
    }
}

function bwPayload(string $sha, string $private, callable $request): array
{
    $sha = bwSha($sha);
    $archive = $request('https://codeload.github.com/' . BW_REPO . "/zip/$sha", BW_LIMIT);
    $temporary = tempnam($private, 'download-');
    if ($temporary === false || dirname($temporary) !== $private) {
        throw new BandwidthInstallerError('Could not create a private release staging file.');
    }

    $zip = new ZipArchive();
    $opened = false;
    try {
        $opened = file_put_contents($temporary, $archive) === strlen($archive)
            && $zip->open($temporary, ZipArchive::RDONLY) === true;
        unset($archive);
        if (!$opened) {
            throw new BandwidthInstallerError('The checked GitHub archive could not be opened.');
        }
        $root = "music-$sha/";
        $manifest = bwJson(bwArchiveFile($zip, $root . 'release-manifest.json', 65536));
        $files = $manifest['files'] ?? null;
        if (($manifest['schema'] ?? null) !== 1 || !is_array($files)
            || count($files) > 200 || array_diff(BW_REQUIRED, array_keys($files))) {
            throw new BandwidthInstallerError('The checked release has an incomplete website manifest.');
        }

        $loader = bwArchiveFile($zip, $root . 'loader.php', 262144);
        bwVerifyDigest($manifest['loader_sha256'] ?? null, $loader);
        if (!str_starts_with($loader, "<?php\n")) {
            throw new BandwidthInstallerError('The checked loader is not a PHP installer.');
        }

        $remaining = BW_LIMIT;
        $payload = [];
        foreach ($files as $path => $digest) {
            if (!is_string($path) || !bwSiteFile($path)) {
                throw new BandwidthInstallerError('The release contains a path outside the Bandwidth website.');
            }
            $bytes = bwArchiveFile($zip, $root . $path, $remaining);
            bwVerifyDigest($digest, $bytes);
            $payload[$path] = $bytes;
            $remaining -= strlen($bytes);
        }
        return ['loader' => $loader, 'files' => $payload];
    } finally {
        if ($opened) {
            $zip->close();
        }
        unlink($temporary);
    }
}

function bwDirectory(string $path, int $mode): void
{
    if (is_link($path) || (!is_dir($path) && !@mkdir($path, $mode) && !is_dir($path))) {
        throw new BandwidthInstallerError('Could not create or open a required directory.');
    }
}

function bwPrivateDirectory(string $root, string $target): string
{
    $outer = $root;
    for ($ancestor = $root; $ancestor !== dirname($ancestor); $ancestor = dirname($ancestor)) {
        if (in_array(basename($ancestor), ['public_html', 'htdocs', 'httpdocs', 'www'], true)) {
            $outer = $ancestor;
        }
    }
    $parent = dirname($outer);
    if ($parent === '/' || !is_writable($parent)) {
        throw new BandwidthInstallerError('The installer needs writable private storage above the document root.');
    }
    $name = substr(hash('sha256', $target), 0, 18);
    $private = "$parent/.bandwidth-$name";
    bwDirectory($private, 0700);
    if ((fileperms($private) & 0777) !== 0700 || stat($private)['dev'] !== stat($target)['dev']) {
        throw new BandwidthInstallerError('Private storage needs mode 0700 on the same filesystem as the site.');
    }
    return $private;
}

function bwAtomicWrite(string $path, string $bytes, string $private, int $mode): void
{
    if (is_link($path) || (file_exists($path) && !is_file($path))) {
        throw new BandwidthInstallerError('An existing file could not be replaced safely.');
    }
    $temporary = tempnam($private, 'staging-');
    if ($temporary === false || dirname($temporary) !== $private) {
        throw new BandwidthInstallerError('Could not create a private staging file.');
    }
    try {
        if (file_put_contents($temporary, $bytes) !== strlen($bytes)
            || !chmod($temporary, $mode) || !rename($temporary, $path)) {
            throw new BandwidthInstallerError('The host could not activate the staged file.');
        }
    } finally {
        if (is_file($temporary)) {
            unlink($temporary);
        }
    }
}

function bwStore(string $path, array $data, string $private): void
{
    bwAtomicWrite($path, json_encode($data, JSON_THROW_ON_ERROR) . "\n", $private, 0600);
}

function bwRenderIndex(string $html, array $release): string
{
    $sha = bwSha($release['sha'] ?? null);
    $branch = $release['branch'] ?? '';
    if (!in_array($branch, ['main', BW_PREVIEW], true)) {
        throw new BandwidthInstallerError('The release branch is invalid.');
    }
    $prefix = "./bandwidth-releases/$sha/";
    $html = str_replace(
        ['"./assets/', '"./artists/', '"./why-choice-matters.html"'],
        ['"' . $prefix . 'assets/', '"' . $prefix . 'artists/', '"' . $prefix . 'why-choice-matters.html"'],
        $html
    );
    return rtrim($html) . "\n<!-- Bandwidth release: $sha $branch -->\n";
}

function bwActiveRelease(string $target): ?array
{
    $home = "$target/index.html";
    if (!file_exists($home) && !is_link($home)) {
        return null;
    }
    $bytes = bwFile($home, 262144);
    if (!preg_match('/\n<!-- Bandwidth release: ([a-f0-9]{40}) (main|bandwidth-preview) -->\n\z/', $bytes, $match)) {
        throw new BandwidthInstallerError('This folder already has an index.html. Select a dedicated Bandwidth folder.');
    }
    $release = ['sha' => $match[1], 'branch' => $match[2]];
    $source = bwFile("$target/bandwidth-releases/{$match[1]}/index.html", 262144);
    if ($bytes !== bwRenderIndex($source, $release)) {
        throw new BandwidthInstallerError('The installed homepage differs from its release. Restore it from your hosting backup.');
    }
    return $release;
}

function bwStage(string $target, string $private, string $sha, array $files): void
{
    $mask = umask(0022);
    $stage = null;
    try {
        $releases = "$target/bandwidth-releases";
        bwDirectory($releases, 0755);
        $destination = "$releases/$sha";
        if (is_link($destination)) {
            throw new BandwidthInstallerError('The release directory cannot be used safely.');
        }
        if (is_dir($destination)) {
            foreach ($files as $path => $bytes) {
                $installed = "$destination/$path";
                if (realpath($installed) !== $installed || bwFile($installed, BW_LIMIT) !== $bytes) {
                    throw new BandwidthInstallerError('Existing release files differ from the checked commit.');
                }
            }
            return;
        }

        $stage = "$private/release-" . bin2hex(random_bytes(8));
        bwDirectory($stage, 0755);
        foreach ($files as $path => $bytes) {
            $file = "$stage/$path";
            $directory = dirname($file);
            if (!is_dir($directory) && !mkdir($directory, 0755, true)) {
                throw new BandwidthInstallerError('Could not stage the release directory.');
            }
            bwAtomicWrite($file, $bytes, $private, 0644);
        }
        if (!rename($stage, $destination)) {
            throw new BandwidthInstallerError('Could not publish the checked release files.');
        }
    } finally {
        umask($mask);
        if ($stage !== null && is_dir($stage)) {
            $iterator = new RecursiveIteratorIterator(
                new RecursiveDirectoryIterator($stage, FilesystemIterator::SKIP_DOTS),
                RecursiveIteratorIterator::CHILD_FIRST
            );
            foreach ($iterator as $entry) {
                $entry->isDir() ? rmdir($entry->getPathname()) : unlink($entry->getPathname());
            }
            rmdir($stage);
        }
    }
}

function bwActivate(string $target, string $private, string $index, string $loader): void
{
    $path = "$target/loader.php";
    $old = bwFile($path, 262144);
    $changed = $loader !== $old;
    if ($changed) {
        bwAtomicWrite("$private/loader-last.php", $old, $private, 0600);
        bwAtomicWrite($path, $loader, $private, 0644);
    }
    try {
        bwAtomicWrite("$target/index.html", $index, $private, 0644);
    } catch (Throwable $failure) {
        if ($changed) {
            bwAtomicWrite($path, $old, $private, 0644);
        }
        throw $failure;
    } finally {
        if ($changed && function_exists('opcache_invalidate')) {
            opcache_invalidate($path, true);
        }
    }
}

function bwInstall(string $target, string $private, array $release, array $payload): void
{
    $active = bwActiveRelease($target);
    $sha = bwSha($release['sha'] ?? null);
    bwStage($target, $private, $sha, $payload['files']);
    bwAtomicWrite("$private/loader-$sha.php", $payload['loader'], $private, 0600);
    if ($active !== null && $active['sha'] !== $sha) {
        bwStore("$private/previous-$sha.json", $active, $private);
    }
    bwActivate($target, $private, bwRenderIndex($payload['files']['index.html'], $release), $payload['loader']);
}

function bwRollback(string $target, string $private): void
{
    $active = bwActiveRelease($target);
    if ($active === null || !is_file("$private/previous-{$active['sha']}.json")) {
        throw new BandwidthInstallerError('There is no previously installed release to restore.');
    }
    $release = bwJson(bwFile("$private/previous-{$active['sha']}.json", 4096));
    $sha = bwSha($release['sha'] ?? null);
    $index = bwFile("$target/bandwidth-releases/$sha/index.html", 262144);
    $loader = bwFile("$private/loader-$sha.php", 262144);
    bwActivate($target, $private, bwRenderIndex($index, $release), $loader);
}

function bwPost(string $key): string
{
    return is_string($_POST[$key] ?? null) ? $_POST[$key] : '';
}

function bwEscape(string $value): string
{
    return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function bwRedirect(): never
{
    header('Location: ./loader.php', true, 303);
    exit;
}

function bwPanel(string $directory, ?callable $request = null): void
{
    $request ??= 'bwRequest';
    ini_set('display_errors', '0');
    header('Cache-Control: no-store');
    header('Content-Type: text/html; charset=utf-8');
    header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
    header('X-Content-Type-Options: nosniff');
    header('Referrer-Policy: no-referrer');

    $ready = $configured = $signedIn = $rollback = false;
    $active = $selection = null;
    $error = $notice = '';
    $lock = null;

    try {
        $rootPath = $_SERVER['DOCUMENT_ROOT'] ?? '';
        $root = $rootPath === '' ? false : realpath($rootPath);
        $target = realpath($directory);
        if ($root === false || $target === false || ($target !== $root && !str_starts_with($target, "$root/"))) {
            throw new BandwidthInstallerError('Use a dedicated folder inside the website document root.');
        }
        if (file_exists("$target/index.php") || is_link("$target/index.php")) {
            throw new BandwidthInstallerError('This folder already has an index.php. Select a dedicated Bandwidth folder.');
        }
        $https = in_array(strtolower((string) ($_SERVER['HTTPS'] ?? '')), ['on', '1'], true)
            || (string) ($_SERVER['SERVER_PORT'] ?? '') === '443';
        $local = PHP_SAPI === 'cli-server' && in_array($_SERVER['REMOTE_ADDR'] ?? '', ['127.0.0.1', '::1'], true);
        if (!$https && !$local) {
            throw new BandwidthInstallerError('Open the installer over HTTPS.');
        }
        if (!extension_loaded('curl') || !class_exists(ZipArchive::class)) {
            throw new BandwidthInstallerError('Enable the cURL and ZIP PHP extensions in cPanel.');
        }

        $private = bwPrivateDirectory($root, $target);
        bwDirectory("$private/sessions", 0700);
        session_save_path("$private/sessions");
        session_name('BANDWIDTH' . substr(hash('sha256', $target), 0, 12));
        $cookiePath = implode('/', array_map('rawurlencode', explode('/', substr($target, strlen($root))))) . '/';
        session_set_cookie_params(['path' => $cookiePath, 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
        if (!session_start(['use_strict_mode' => 1, 'use_only_cookies' => 1])) {
            throw new BandwidthInstallerError('The host could not start a private installer session.');
        }
        $_SESSION['csrf'] ??= bin2hex(random_bytes(32));

        $posting = ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST';
        if ($posting) {
            if (!hash_equals($_SESSION['csrf'], bwPost('csrf'))) {
                throw new BandwidthInstallerError('This form expired. Reload the installer and try again.');
            }
            $lockPath = "$private/install.lock";
            $lock = is_link($lockPath) ? false : fopen($lockPath, 'c');
            if ($lock === false || !flock($lock, LOCK_EX | LOCK_NB)) {
                throw new BandwidthInstallerError('The installer is busy. Try again shortly.');
            }
        }

        $active = bwActiveRelease($target);
        $rollback = $active !== null && is_file("$private/previous-{$active['sha']}.json");
        $authPath = "$private/auth.json";
        $configured = file_exists($authPath) || is_link($authPath);
        $auth = $configured ? bwJson(bwFile($authPath, 4096)) : [];
        if (($configured && !is_string($auth['pin'] ?? null)) || (!$configured && $active !== null)) {
            throw new BandwidthInstallerError('The installer PIN record needs to be recovered from your hosting backup.');
        }
        $signedIn = $configured && ($_SESSION['signedUntil'] ?? 0) > time();
        $notice = $signedIn ? ($_SESSION['notice'] ?? '') : '';
        unset($_SESSION['notice']);
        $ready = true;

        if ($posting) {
            $action = bwPost('action');
            if ($action === 'setup' && !$configured) {
                $pin = bwPost('pin');
                if (!preg_match('/\A[0-9]{6,12}\z/', $pin) || !hash_equals($pin, bwPost('confirm'))) {
                    throw new BandwidthInstallerError('Choose and confirm a PIN of 6 to 12 digits.');
                }
                bwStore($authPath, ['pin' => password_hash($pin, PASSWORD_DEFAULT), 'failures' => 0, 'retryAfter' => 0], $private);
                bwRedirect();
            }
            if ($action === 'signin' && $configured && !$signedIn) {
                if (($auth['retryAfter'] ?? 0) > time()) {
                    throw new BandwidthInstallerError('Too many attempts. Try again in ten minutes.');
                }
                $pin = bwPost('pin');
                if (!preg_match('/\A[0-9]{6,12}\z/', $pin) || !password_verify($pin, $auth['pin'])) {
                    $auth['failures'] = (($auth['retryAfter'] ?? 0) > 0 ? 0 : ($auth['failures'] ?? 0)) + 1;
                    $auth['retryAfter'] = $auth['failures'] >= 5 ? time() + 600 : 0;
                    bwStore($authPath, $auth, $private);
                    throw new BandwidthInstallerError('That PIN did not match.');
                }
                $auth['failures'] = $auth['retryAfter'] = 0;
                bwStore($authPath, $auth, $private);
                if (!session_regenerate_id(true)) {
                    throw new BandwidthInstallerError('The host could not secure the signed-in session.');
                }
                $_SESSION = ['csrf' => bin2hex(random_bytes(32)), 'signedUntil' => time() + 1800];
                bwRedirect();
            }
            if (!$signedIn) {
                throw new BandwidthInstallerError('Sign in with your PIN to manage Bandwidth.');
            }
            if ($action === 'signout') {
                $_SESSION = [];
                session_regenerate_id(true);
                bwRedirect();
            }
            if ($action === 'check') {
                unset($_SESSION['selection']);
                $_SESSION['selection'] = bwCheckedRelease($request, $active) + ['expires' => time() + 600];
                bwRedirect();
            }
            if ($action === 'install') {
                $selection = $_SESSION['selection'] ?? [];
                if (($selection['expires'] ?? 0) <= time() || ($selection['sha'] ?? '') !== bwPost('sha')) {
                    throw new BandwidthInstallerError('Check GitHub and review the commit again before installing.');
                }
                bwInstall($target, $private, $selection, bwPayload($selection['sha'], $private, $request));
                unset($_SESSION['selection']);
                $_SESSION['notice'] = 'Bandwidth and its installer are up to date for the selected commit.';
                bwRedirect();
            }
            if ($action === 'rollback') {
                bwRollback($target, $private);
                unset($_SESSION['selection']);
                $_SESSION['notice'] = 'The previous Bandwidth website and installer were restored.';
                bwRedirect();
            }
            throw new BandwidthInstallerError('This installer action is unavailable.');
        }
    } catch (BandwidthInstallerError $failure) {
        http_response_code(422);
        $error = $failure->getMessage();
    } catch (Throwable $failure) {
        http_response_code(500);
        error_log('Bandwidth installer: ' . $failure->getMessage());
        $error = 'The host could not complete the operation. Check the server error log.';
    } finally {
        if (is_resource($lock)) {
            fclose($lock);
        }
    }

    if ($signedIn && ($_SESSION['selection']['expires'] ?? 0) > time()) {
        $selection = $_SESSION['selection'];
    } else {
        $selection = null;
    }
    $csrf = bwEscape($_SESSION['csrf'] ?? '');
    $csrfInput = '<input type="hidden" name="csrf" value="' . $csrf . '">';
    ?>
<!doctype html>
<html lang="en-AU">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bandwidth installer</title>
  <style>
    :root{color-scheme:dark;background:#0c0c0c;color:#f5f5f5;font:1rem/1.55 system-ui,sans-serif}
    *{box-sizing:border-box}
    main{width:min(100% - 32px,720px);margin:clamp(24px,8vw,96px) auto}
    h1{font-size:clamp(2rem,7vw,3.7rem);line-height:1;letter-spacing:-.065em;margin:7px 0 16px}
    p{margin:10px 0;color:#c9c9c9}
    a{color:inherit;text-underline-offset:4px}
    .mark{display:inline-flex;align-items:baseline;gap:.4em;font-weight:750}
    section{margin:16px 0;padding:18px;border:1px solid #444;background:#161616;border-radius:12px}
    label{display:grid;gap:5px;margin:8px 0 12px}
    input{font:inherit;padding:8px;border:1px solid #666;border-radius:6px;background:#101010;color:inherit}
    button{min-height:44px;padding:7px 13px;border:1px solid #777;border-radius:7px;background:#eee;color:#111;font:650 1rem system-ui;cursor:pointer}
    :focus-visible{outline:2px solid white;outline-offset:3px}
    .secondary{background:#222;color:#eee}
    .actions{display:flex;flex-wrap:wrap;gap:8px}
    .status{color:#fff;border-left:3px solid #aaa;padding-left:12px}
    code{overflow-wrap:anywhere}
    /* Bandwidth meter: start */
    .mark-meter {
      display: inline-flex;
      align-items: flex-end;
      gap: .12em;
      height: .83em;
    }
    .mark-meter i {
      width: .15em;
      height: 100%;
      background: currentColor;
      transform: scaleY(var(--rest));
      transform-origin: bottom;
      animation: meter-level 1.27s steps(5, end) 3;
      animation-delay: var(--delay);
    }
    .mark-meter i:nth-child(1) { --rest: .62; --delay: -.36s; }
    .mark-meter i:nth-child(2) { --rest: .92; --delay: -.67s; }
    .mark-meter i:nth-child(3) { --rest: 1; --delay: -.11s; }
    .mark-meter i:nth-child(4) { --rest: .66; --delay: -.91s; }
    .mark-meter i:nth-child(5) { --rest: .62; --delay: -1.1s; }
    @keyframes meter-level {
      0%, 100% { transform: scaleY(var(--rest)); }
      25% { transform: scaleY(.44); }
      50% { transform: scaleY(1); }
      75% { transform: scaleY(.58); }
    }
    @media (prefers-reduced-motion: reduce) {
      .mark-meter i { animation: none; }
    }
    /* Bandwidth meter: end */
  </style>
</head>
<body>
<main>
  <span class="mark"><span hidden>ılIıı</span><span class="mark-meter" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span> Bandwidth</span>
  <h1>Website installer</h1>
  <p>Install and update the Bandwidth preview from a checked GitHub commit.</p>
  <?php if ($error !== ''): ?><p class="status" role="alert"><?= bwEscape($error) ?></p><?php endif; ?>
  <?php if ($notice !== ''): ?><p class="status" role="status"><?= bwEscape($notice) ?></p><?php endif; ?>
  <?php if ($ready && !$configured): ?>
    <section>
      <h2>Set your installer PIN</h2>
      <form method="post">
        <?= $csrfInput ?><input type="hidden" name="action" value="setup">
        <label>PIN (6 to 12 digits)<input name="pin" type="password" inputmode="numeric" pattern="[0-9]{6,12}" autocomplete="new-password" required></label>
        <label>Confirm PIN<input name="confirm" type="password" inputmode="numeric" pattern="[0-9]{6,12}" autocomplete="new-password" required></label>
        <button type="submit">Save PIN</button>
      </form>
    </section>
  <?php elseif ($ready && !$signedIn): ?>
    <section>
      <h2>Sign in to manage updates</h2>
      <form method="post">
        <?= $csrfInput ?><input type="hidden" name="action" value="signin">
        <label>Installer PIN<input name="pin" type="password" inputmode="numeric" pattern="[0-9]{6,12}" autocomplete="current-password" required></label>
        <button type="submit">Sign in</button>
      </form>
    </section>
  <?php elseif ($ready): ?>
    <section>
      <h2>Installed release</h2>
      <p>Installer version <?= BW_VERSION ?></p>
      <?php if ($active): ?>
        <p><code><?= bwEscape($active['sha']) ?></code></p><p><a href="./">Open Bandwidth</a></p>
      <?php else: ?><p>Ready for the first install.</p><?php endif; ?>
      <div class="actions">
        <form method="post"><?= $csrfInput ?><button name="action" value="check">Check GitHub</button></form>
        <?php if ($rollback): ?>
          <form method="post"><?= $csrfInput ?><button class="secondary" name="action" value="rollback">Restore previous release</button></form>
        <?php endif; ?>
        <form method="post"><?= $csrfInput ?><button class="secondary" name="action" value="signout">Sign out</button></form>
      </div>
    </section>
    <?php if ($selection): ?>
      <section>
        <h2>Checked release</h2>
        <p><a href="https://github.com/<?= BW_REPO ?>/commit/<?= bwEscape($selection['sha']) ?>"><code><?= bwEscape($selection['sha']) ?></code></a> · <?= bwEscape($selection['branch']) ?></p>
        <p>The install updates the website and this loader together.</p>
        <form method="post">
          <?= $csrfInput ?><input type="hidden" name="sha" value="<?= bwEscape($selection['sha']) ?>">
          <button name="action" value="install">Install this checked commit</button>
        </form>
      </section>
    <?php endif; ?>
  <?php endif; ?>
</main>
</body>
</html>
    <?php
}

if (isset($_SERVER['SCRIPT_FILENAME']) && realpath($_SERVER['SCRIPT_FILENAME']) === __FILE__) {
    bwPanel(__DIR__);
}
