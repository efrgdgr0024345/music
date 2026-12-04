# Bandwidth listening preview

The preview pairs a monochrome public catalogue with colour palettes chosen in simulated signup. Each page load starts in monochrome with one rotating colour on the Why choice matters button. While browsing as a guest, the button cycles through those colours with a diagonal fade. The button follows the selected palette during simulated signup. Reduced motion keeps the guest button colour still. Choosing a palette sends a water-like ripple across the listening space. Reloading the homepage clears the selected palette and other demo settings for a fresh test. With reduced motion, the colours apply immediately. Try the player, queue, genre filters, search, saved music, Kindness, artist dashboard and hosting export, Forward Fund calculator and creator ballot. The artist sites are separately portable examples. They bring their own layout, artwork and audio and do not need the catalogue application to run.

## First install on EasyAI

1. For a fresh install, upload the [current loader.php](https://raw.githubusercontent.com/efrgdgr0024345/music/main/loader.php) into the **music/** directory under the EasyAI document root.
2. Open [the Bandwidth installer](https://easyai.com.au/music/loader.php) over HTTPS and set and confirm a 6–12 digit installer PIN. Sign in on the next visit.
3. Choose **Check GitHub** and **Install this checked commit**. Open [the Bandwidth preview](https://easyai.com.au/music/).

The installer needs PHP 8.1 or newer, cURL and ZIP, verified HTTPS access to GitHub, and writable private storage above the document root on the same filesystem.

## Updates

Use the same installer and PIN. The console shows the exact commit after its **bandwidth-site** GitHub Actions check passes. It reads main once that branch has a checked Bandwidth build. Until then, the checked bandwidth-preview branch can supply the first review release.

**Install this checked commit** downloads that immutable snapshot, checks the SHA-256 manifest, stages the complete website, replaces the root loader when its bytes changed, then switches the homepage. Both the website and loader can be restored with **Restore previous release**. Versioned assets are retained so open tabs and rollbacks still work. No GitHub token or new file upload is needed for ordinary updates.

## Run locally

From the repository root, run **python3 -m http.server 8000** and open **http://localhost:8000/**. The relative-path build also works in a static web directory. Publish just **index.html**, **why-choice-matters.html**, **assets/** and **artists/** when using static hosting.

Regenerate the tracked manifest with **node tools/release-manifest.mjs** whenever website or loader files change. Local checks:

- **node --check assets/app.js**
- **node --test tools/site.test.mjs**
- **node tools/release-manifest.mjs --check**
- **php -l loader.php**
- **php tools/loader.test.php**

See [media credits](../assets/credits.txt) for photograph, font and generated-fixture provenance. The three tracks and cover images were made for the prototype; the artist identities and financial figures are fictional.

## Preview scope

The player uses original MP3 recordings. Personal themes, interests and saved tracks can be cleared by reloading the homepage or ending the demo from Appearance. The free-start form previews file metadata locally. Kindness copies a note, the Forward Fund does arithmetic, and the ballot records a choice on the current page. Accounts, public upload, payments, message delivery, live performances and live voting are later work.

Independent HTTPS artist and starter origins need authorised hosting before network delivery, bounded prebuffer, range seeking and migration can be verified across hosts. The included tests check local manifest integrity and stable IDs with rebased fixture URLs.

## Signup preferences

**Join Bandwidth** opens the palette picker. The John F. Kennedy quotation starts to fade in half a second before the colour wash ends and has a 6.24-second scene. “Free the artist. Free the world.” appears above the Bandwidth wordmark, followed by the 9.1-second “100% Royalties to artists” screen and its historical line. The preferences screen fades in after the intro. With reduced motion, the palette applies instantly and the scenes hold without fades.

The interest screen starts with the **Local artists** slider, followed by Music, Poetry and Other interests. Categories ease open and closed, and selecting an interest makes space for its slider directly below the selected button. The track runs from **Less** to **More**. Near the **More** end, optional styles or topics fade in. The choices are editable from **Appearance → Your interests**. They stay in browser storage and the current catalogue order is independent of them.

**Continue** opens the final signup preview. Enter a sample email address, phone number or public wallet ID, or try a combination. Selecting a field softens the other options, which remain available. The privacy message types “Your data.......”, flashes the caret three times, then types “Never Bought Borrowed Or Sold”. “Never” pops quickly and “Sold” gradually brightens and grows. The preview clears those entries on close and completes locally without sending or saving them.

Completing the signup preview reveals the **Settings** cog and a dismissible **Personalize your experience** tip. For testing, open **Join Bandwidth**, choose a palette and press **Bypass** in the John F. Kennedy quote box. This completes the preview with the selected palette.

- **Appearance** offers the same eight palettes as signup. Choose a primary colour and an analogous, split complementary, triadic or monochromatic harmony. You can edit the supporting colours directly. The colour wave runs from the top-right corner behind the open panel. Pick a text sample or select a heading or paragraph on the page, then apply a colour, font or size throughout Bandwidth. Choose a studio image or a local photo and download a CSS file with your appearance choices. Images retain their hues beneath a light grey overlay.
- **Listening** uses the same controls and selections as signup, including local artists, music, poetry and other interests.
- **Discovery** compares catalogue order with less-heard-first recommendations using the demo catalogue. Try a direct search to see how it bypasses recommendation ordering. Community proposals are linked from the comparison.
- **Profile** offers starter avatars and local profile pictures. **Buy avatar** opens the demo shop. Artists can add a sample listing with their artwork, brand and AUD price, and a demo purchase selects the avatar and records a local sample sale.

Pictures, style changes, listings and sample purchases stay in the current tab. Reloading resets the preview.

The white circle above the player opens **Development admin**. Its read-only **Style guide** shows the active palette and examples of the roles used across Bandwidth.

## Poetry alongside other artists

Choose **Creators** on the homepage to find excerpts and open two original poems. The fictional poets’ pages are standalone HTML files with local styles and text. Each can be hosted independently.

## Visual art and collaborations

Open **Creators** and scroll to **Visual art** for two portable example portfolios. Use **Showcase your work** to preview a gallery card with a local image, an optional portfolio and an optional artist-owned shop or support link. The gallery card stays in the current tab. **Find collaborators** filters example creators by practice and by a city you enter, or shows worldwide matches. You can copy a brief to share yourself, including optional budget, credit and rights details.
