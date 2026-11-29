<?php
declare(strict_types=1);

require dirname(__DIR__) . '/loader.php';

function expect(bool $condition, string $message): void
{
    if (!$condition) {
        throw new RuntimeException($message);
    }
}

function expectRejection(callable $action, string $message): void
{
    try {
        $action();
    } catch (BandwidthInstallerError $error) {
        expect(str_contains($error->getMessage(), $message), 'Unexpected rejection: ' . $error->getMessage());
        return;
    }
    throw new RuntimeException('Expected refusal: ' . $message);
}

function eraseTestDirectory(string $directory): void
{
    $iterator = new RecursiveIteratorIterator(
        new RecursiveDirectoryIterator($directory, FilesystemIterator::SKIP_DOTS),
        RecursiveIteratorIterator::CHILD_FIRST
    );
    foreach ($iterator as $file) {
        $file->isDir() ? rmdir($file->getPathname()) : unlink($file->getPathname());
    }
    rmdir($directory);
}

function packageRelease(string $directory, string $sha, array $files, string $loader, bool $corrupt = false): string
{
    $path = "$directory/archive.zip";
    $zip = new ZipArchive();
    expect($zip->open($path, ZipArchive::CREATE | ZipArchive::OVERWRITE) === true, 'Archive fixture could not be written.');
    $prefix = "music-$sha/";
    $manifest = ['schema' => 1, 'loader_sha256' => hash('sha256', $loader), 'files' => []];
    foreach ($files as $name => $content) {
        $manifest['files'][$name] = hash('sha256', $content);
        $zip->addFromString($prefix . $name, $content);
    }
    if ($corrupt) {
        $manifest['files']['index.html'] = str_repeat('0', 64);
    }
    $zip->addFromString($prefix . 'release-manifest.json', json_encode($manifest, JSON_THROW_ON_ERROR));
    $zip->addFromString($prefix . 'loader.php', $loader);
    $zip->close();
    return bwFile($path, BW_LIMIT);
}

$directory = sys_get_temp_dir() . '/bandwidth-test-' . bin2hex(random_bytes(8));
$target = "$directory/public";
$private = "$directory/private";
mkdir($directory, 0700);
mkdir($target);
mkdir($private, 0700);
try {
    $older = str_repeat('a', 40);
    $newer = str_repeat('b', 40);
    $checked = static function (string $url) use ($older, $newer): string {
        if (str_contains($url, '/git/ref/heads/')) {
            return json_encode(['object' => ['sha' => str_ends_with($url, 'main') ? $older : $newer]], JSON_THROW_ON_ERROR);
        }
        $checks = str_contains($url, $newer) ? [[
            'name' => BW_CHECK, 'head_sha' => $newer, 'app' => ['slug' => 'github-actions'],
            'status' => 'completed', 'conclusion' => 'success',
        ]] : [];
        return json_encode(['check_runs' => $checks], JSON_THROW_ON_ERROR);
    };
    $release = bwCheckedRelease($checked, null);
    expect($release['sha'] === $newer && $release['branch'] === BW_PREVIEW, 'Preview bootstrap was not selected.');
    expectRejection(static fn() => bwCheckedRelease($checked, ['branch' => 'main']), 'waiting');

    $source = dirname(__DIR__);
    $firstLoader = bwFile("$source/loader.php", 262144);
    $secondLoader = $firstLoader . "\n// Fixture loader replacement.\n";
    $manifest = bwJson(bwFile("$source/release-manifest.json", 65536));
    $files = [];
    foreach ($manifest['files'] as $path => $digest) {
        $files[$path] = bwFile("$source/$path", BW_LIMIT);
        bwVerifyDigest($digest, $files[$path]);
    }
    bwVerifyDigest($manifest['loader_sha256'], $firstLoader);
    file_put_contents("$target/loader.php", $firstLoader);
    file_put_contents("$target/index.html", 'Unmanaged page');
    $first = ['sha' => $older, 'branch' => BW_PREVIEW];
    $payload = ['loader' => $firstLoader, 'files' => $files];
    expectRejection(static fn() => bwInstall($target, $private, $first, $payload), 'already has an index.html');
    expect(bwFile("$target/index.html", 1024) === 'Unmanaged page', 'An unrelated page was overwritten.');
    unlink("$target/index.html");

    $originalMask = umask(0077);
    try {
        bwInstall($target, $private, $first, $payload);
        expect(umask() === 0077, 'The installation changed the caller’s umask.');
        $public = "$target/bandwidth-releases/$older";
        expect((fileperms("$public/assets") & 0777) === 0755, 'The release assets are not publicly traversable.');
        expect((fileperms("$public/artists/midnight") & 0777) === 0755, 'Nested artist paths are not publicly traversable.');
    } finally {
        umask($originalMask);
    }
    expect(bwActiveRelease($target) === $first, 'The first release did not activate.');
    expect(str_contains(bwFile("$target/index.html", 262144), "./bandwidth-releases/$older/assets/site.css"), 'The installed homepage points outside its release.');

    expect(str_contains(bwFile("$target/index.html", 262144), "./bandwidth-releases/$older/why-choice-matters.html"), 'The homepage guide link does not resolve inside its release.');
    expect(bwFile("$public/why-choice-matters.html", 262144) === $files['why-choice-matters.html'], 'The standalone guide was not installed intact.');

    $bad = packageRelease($directory, $newer, $files, $secondLoader, true);
    expectRejection(static fn() => bwPayload($newer, $private, static fn() => $bad), 'integrity check');
    expect(bwActiveRelease($target) === $first, 'A corrupted release changed the installed site.');

    $files['index.html'] = str_replace('New voices.', 'Second fixture release.', $files['index.html']);
    $archive = packageRelease($directory, $newer, $files, $secondLoader);
    $payload = bwPayload($newer, $private, static fn() => $archive);
    $second = ['sha' => $newer, 'branch' => 'main'];
    bwInstall($target, $private, $second, $payload);
    expect(bwActiveRelease($target) === $second, 'The second release did not activate.');
    expect(bwFile("$target/loader.php", 262144) === $secondLoader, 'The installed loader did not update.');
    expect(is_file("$target/bandwidth-releases/$older/assets/app.js"), 'The prior release disappeared.');
    bwInstall($target, $private, $second, $payload);
    bwRollback($target, $private);
    expect(bwActiveRelease($target) === $first, 'Rollback did not restore the previous website.');
    expect(bwFile("$target/loader.php", 262144) === $firstLoader, 'Rollback did not restore the previous loader.');
    echo "Checked release selection, archive integrity, initial install, self-update and rollback passed.\n";
} finally {
    eraseTestDirectory($directory);
}
