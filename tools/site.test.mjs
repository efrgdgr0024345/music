import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { tracks, selectTracks } from "../assets/catalogue.js";

const root = new URL("../", import.meta.url);
const index = readFileSync(new URL("index.html", root), "utf8");

test("the supplied Unicode mark, exact tagline and relative references are present", () => {
  const expected = [0x0131, 0x006c, 0x0049, 0x0131, 0x0131];
  const mark = index.match(/<span class="mark" aria-hidden="true"><span class="sr-only">([^<]+)/)[1];
  assert.deepEqual([...mark].map((character) => character.codePointAt(0)), expected);
  assert.match(index, /Your Bandwidth - Your ideas - Your Royalties/);
  const references = index.matchAll(/(?:href|src)="(\.\/(?:assets|artists)\/[^"#]+)(?:#[^"]*)?"/g);
  for (const [, path] of references) {
    assert.ok(readFileSync(new URL(path, root)).length, path);
  }
});

test("discovery balances suggestions while search and intentional genre selections remain available", () => {
  const order = (balance) => selectTracks({ genre: "", query: "", balance }).map((track) => track.id);
  assert.deepEqual(order(true), ["night-window", "room-in-the-rain", "salt-lines"]);
  assert.deepEqual(order(false), ["night-window", "salt-lines", "room-in-the-rain"]);
  for (const balance of [true, false]) {
    assert.deepEqual(
      selectTracks({ genre: "", query: "    SOFT static", balance }).map((track) => track.id),
      ["room-in-the-rain"],
    );
    assert.deepEqual(
      selectTracks({ genre: "Instrumental", query: "", balance }).map((track) => track.id),
      ["salt-lines"],
    );
  }
  assert.deepEqual(selectTracks({ genre: "", query: "unmatched", balance: true }), []);
});

test("portable artist manifests identify original, intact audio without changing IDs across origins", () => {
  const trackIds = new Set();
  for (const track of tracks) {
    const manifest = JSON.parse(readFileSync(new URL("manifest.json", track.artistPage), "utf8"));
    assert.equal(manifest.schema, 1);
    assert.equal(manifest.fixture, true);
    assert.equal(manifest.artist.id, track.artistId);
    assert.equal(manifest.artist.name, track.artist);
    const [entry] = manifest.tracks;
    assert.equal(entry.id, track.id);
    assert.equal(entry.title, track.title);
    assert.equal(entry.durationSeconds, track.duration);
    assert.equal(entry.mime, "audio/mpeg");
    assert.equal(entry.allowPrefetch, false);
    assert.ok(!trackIds.has(entry.id));
    trackIds.add(entry.id);

    const audio = readFileSync(new URL(entry.audio, track.artistPage));
    assert.equal(audio.length, entry.bytes);
    assert.equal(createHash("sha256").update(audio).digest("hex"), entry.sha256);
    assert.ok(readFileSync(new URL(entry.artwork, track.artistPage)).length);
    const moved = new URL(entry.audio, "https://artist.example/catalogue/index.html");
    assert.equal(moved.href, "https://artist.example/catalogue/track.mp3");
    assert.equal(manifest.tracks[0].id, track.id);
    assert.match(readFileSync(new URL(track.artistPage), "utf8"), /Local artist-site fixture/);
  }
});


test("Bandwidth wordmarks match the scalable animated reference", () => {
  const css = readFileSync(new URL("assets/meter.css", root), "utf8").trimEnd();
  const reference = readFileSync(new URL("reference/bandwidth-logo.svg", root), "utf8");
  const compact = (text) => text.replace(/\s+/g, " ").trim();
  const animationRules = (text) => compact(text.slice(text.indexOf("transform: scaleY(var(--rest));")));
  const svgStyle = reference.match(/<style>([\s\S]*?)<\/style>/)[1].replaceAll(".mark-meter rect", ".mark-meter i");
  assert.equal(animationRules(svgStyle), animationRules(css));
  assert.match(reference, />ılIıı Bandwidth<\/title>/);

  const svgUnits = (rule) => Math.round(Number(css.match(rule)[1]) * 100);
  const height = svgUnits(/height: ([.\d]+)em/);
  const width = svgUnits(/width: ([.\d]+)em/);
  const gap = svgUnits(/gap: ([.\d]+)em/);
  const restingScales = [...css.matchAll(/--rest: ([.\d]+);/g)].map(([, scale]) => Number(scale));
  const viewWidth = restingScales.length * width + (restingScales.length - 1) * gap;
  assert.ok(reference.includes(`viewBox="0 0 ${viewWidth} ${height}"`));
  assert.ok(reference.includes(`transform="translate(0 ${height})"`));
  const bars = [...reference.matchAll(/<rect x="(\d+)" y="(-\d+)" width="(\d+)" height="(\d+)" transform="scale\(1 ([.\d]+)\)"\/>/g)];
  assert.deepEqual(bars.map(([, ...values]) => values.map(Number)), restingScales.map((scale, index) => [
    index * (width + gap), -height, width, height, scale,
  ]));

  const standalonePages = ["loader.php", ...["after-hours", "coastline", "field", "midnight", "soft", "mara-fen", "rowan-quill"]
    .map((artist) => `artists/${artist}/index.html`)];
  for (const path of standalonePages) {
    const page = readFileSync(new URL(path, root), "utf8");
    const mirrored = page.split("/* Bandwidth meter: start */\n")[1]?.split("    /* Bandwidth meter: end */")[0];
    assert.ok(mirrored, path);
    assert.equal(compact(mirrored), compact(css), path);
    assert.match(page, /<span hidden>ılIıı<\/span><span class="mark-meter" aria-hidden="true">(?:<i><\/i>){5}<\/span>/, path);
  }
});
