<template>
  <div class="site torbuddy">
    <!-- ------------------------------------------------------------ hero -->
    <header class="hero">
      <div class="hero-copy">
        <img
          class="brand-mark"
          src="/torbuddy/mark.png"
          width="96"
          height="96"
          alt=""
        />
        <h1>Your whole queue,<br />in your pocket.</h1>

        <p class="lead">
          TorBuddy is an independent, unofficial client for TorBox. Sign in with your own
          account and manage torrents, Usenet and web downloads from your phone. Add links,
          check the cache, stream with the built-in player and keep an eye on slots and usage.
          The app talks to TorBox directly; no developer server sits in the middle.
        </p>

        <div class="cta">
          <a
            class="btn btn-primary"
            href="https://play.google.com/store/apps/details?id=dev.msartore.torbuddy"
          >
            Get it on Google Play
            <span class="btn-note">Free · Android 7+</span>
          </a>
        </div>

        <ul class="hints">
          <li>Unofficial TorBox client</li>
          <li>Torrents · Usenet · Web</li>
          <li>Phone, tablet and foldable</li>
        </ul>
      </div>

      <figure class="phone hero-phone">
        <img
          src="/torbuddy/home.png"
          width="620"
          height="1378"
          alt="TorBuddy home screen with combined throughput, active transfers, monthly and slot usage, and items ready on the cloud"
          fetchpriority="high"
        />
      </figure>
    </header>

    <!-- ------------------------------------------------------------ strip -->
    <section class="strip" aria-label="About the app">
      <p>
        TorBuddy is a client, not a service. It does not provide, host or index content:
        everything it shows comes from <strong>your own TorBox account</strong>, and the app
        calls the TorBox API directly over HTTPS. Your API key is encrypted with the Android
        Keystore and never reaches a developer server. TorBox provides the service under
        <a href="https://torbox.app">its own terms</a>.
      </p>
    </section>

    <!-- ------------------------------------------------------------ files -->
    <section id="files" class="feature">
      <div class="feature-copy">
        <p class="eyebrow">01 — Files</p>
        <h2>Every download, one list.</h2>
        <p>
          Torrents, Usenet and web downloads share one adaptive grid, with search, status and
          tag filters, sorting and bulk actions. Large libraries stay readable on a phone and
          spread into columns on a tablet, while the floating navigation island gets out of
          the way as you scroll.
        </p>
        <ul class="ticks">
          <li>All, Torrents, Usenet and Web in one place</li>
          <li>Search by title, hash or tag</li>
          <li>Filter by status and tags, sort by newest or oldest</li>
          <li>Bulk resume, tag and delete from the selection bar</li>
        </ul>
      </div>
      <figure class="phone">
        <img
          src="/torbuddy/files.png"
          width="620"
          height="1378"
          loading="lazy"
          alt="TorBuddy Files screen with the All, Torrents, Usenet and Web selector, search, filter and sort controls, download grid and floating navigation island"
        />
      </figure>
    </section>

    <!-- ------------------------------------------------------------ detail -->
    <section id="detail" class="feature is-reverse">
      <div class="feature-copy">
        <p class="eyebrow">02 — Details</p>
        <h2>The numbers that matter.</h2>
        <p>
          Open an item for progress, seeds and peers, ratio and availability, transfer
          metadata, tags and alternative hashes. Browse the file list, edit the name or tags,
          or move straight into playback.
        </p>
        <ul class="ticks">
          <li>Progress, speed and ETA in one card</li>
          <li>Seeds, peers, ratio and availability</li>
          <li>Tracker, cloud expiry, airlock and size</li>
          <li>File list, tags and alternative hashes</li>
        </ul>
      </div>
      <figure class="phone">
        <img
          src="/torbuddy/detail.png"
          width="620"
          height="1378"
          loading="lazy"
          alt="TorBuddy item detail screen showing progress, seeds and peers, ratio, availability, transfer metadata, tags and alternative hashes"
        />
      </figure>
    </section>

    <!-- ------------------------------------------------------------ add -->
    <section id="add" class="feature">
      <div class="feature-copy">
        <p class="eyebrow">03 — Add</p>
        <h2>Magnet, file or link.</h2>
        <p>
          Start from a magnet URI, a <em>.torrent</em> or <em>.nzb</em> file, or a direct hoster
          URL. The app validates the file locally, reads the metadata and checks the cache
          before you send, then shows the name, file count, seed mode and options in one
          review.
        </p>
        <ul class="ticks">
          <li>Torrent, Usenet and web tabs</li>
          <li>Paste a link, pick a file or open one from another app</li>
          <li>Local validation and a 10 MB upload limit</li>
          <li>Seeding mode, ZIP, queue, cache-only and post-processing</li>
        </ul>
      </div>
      <figure class="phone">
        <img
          src="/torbuddy/add.png"
          width="620"
          height="1378"
          loading="lazy"
          alt="TorBuddy Add download sheet with the torrent, Usenet and web tabs, a magnet field, file picker and options for seeding, ZIP and queueing"
        />
      </figure>
    </section>

    <!-- ------------------------------------------------------------ account -->
    <section id="account" class="feature is-reverse">
      <div class="feature-copy">
        <p class="eyebrow">04 — Settings &amp; Account</p>
        <h2>Your plan, at a glance.</h2>
        <p>
          Settings shows an account summary card that leads to the full Account screen: plan,
          slots, storage and the renewal date, with Details and Usage to expand. Notifications,
          Privacy and About each open their own screen, and sign-out plus the installed version
          sit at the bottom of Settings.
        </p>
        <ul class="ticks">
          <li>Account: plan, slots, used storage, renewal date and usage</li>
          <li>Notifications: permission, background checks and check period</li>
          <li>Privacy: diagnostics, ad privacy, policy and terms</li>
          <li>About: developer, contact, legal and open-source licenses</li>
        </ul>
      </div>
      <figure class="phone">
        <img
          src="/torbuddy/account.png"
          width="620"
          height="1378"
          loading="lazy"
          alt="TorBuddy Account screen with the profile, plan and slots, expandable details and usage cards, privacy entry and log out"
        />
      </figure>
    </section>

    <!-- ------------------------------------------------------------ also -->
    <section class="also">
      <p class="eyebrow">05 — Also in the app</p>
      <div class="also-grid">
        <article class="card cell">
          <h3>Player</h3>
          <p>
            Stream supported video in the built-in Media3 player with embedded audio and
            subtitle tracks, sibling subtitle files from the same download, speed and aspect
            controls, gestures, rotation lock and picture-in-picture.
          </p>
        </article>
        <article class="card cell">
          <h3>Downloads</h3>
          <p>
            Save a file or a ZIP through Android's DownloadManager. It lands in the public
            Downloads folder, survives the app being killed and reports progress in the shade.
          </p>
        </article>
        <article class="card cell">
          <h3>Cache</h3>
          <p>
            Paste info hashes and check what TorBox can serve instantly, up to about 100 per
            check, before you add anything to the queue.
          </p>
        </article>
        <article class="card cell">
          <h3>Open from anywhere</h3>
          <p>
            Tapping a magnet link or a <em>.torrent</em> file in a browser, chat or file manager
            opens the Add sheet with the payload already attached.
          </p>
        </article>
      </div>
    </section>

    <!-- ------------------------------------------------------------ faq -->
    <section class="faq">
      <p class="eyebrow">06 — Questions</p>
      <details>
        <summary>Is TorBuddy free?</summary>
        <p>
          Yes. The app is free and supported by Google AdMob advertising. Usage analytics and
          crash reports are optional, off by default, and can be changed in Settings → Privacy.
        </p>
      </details>
      <details>
        <summary>Does TorBuddy provide or host downloads?</summary>
        <p>
          No. TorBuddy is a client: it connects to your own TorBox account and shows what
          TorBox provides. It does not host, index or distribute content, and you need a
          TorBox account to use it. All content and services come from TorBox under its own
          terms.
        </p>
      </details>
      <details>
        <summary>Where is my API key stored?</summary>
        <p>
          The key is encrypted with AES-GCM using a key held by the Android Keystore, stored in
          the app's private space, and excluded from Android Auto Backup. It is sent only to
          the TorBox API over HTTPS. The developer does not receive it and does not run a
          server that stores your account data.
        </p>
      </details>
      <details>
        <summary>Which Android versions are supported?</summary>
        <p>
          Android 7.0 and newer, on phones, tablets, foldables and wide windows. Navigation
          becomes a rail on larger screens, and rotation does not restart the current screen or
          playback.
        </p>
      </details>
      <details>
        <summary>Does the player use third-party subtitle sites?</summary>
        <p>
          No. The player reads the audio and subtitle tracks embedded in the file and sibling
          subtitle files from the same TorBox download. It never contacts a third-party
          subtitle provider.
        </p>
      </details>
      <details>
        <summary>Is TorBuddy affiliated with TorBox?</summary>
        <p>
          No. TorBuddy is an independent, unofficial client. It is not affiliated with,
          endorsed by, or sponsored by TorBox. TorBox is a trademark of its respective owner
          and is used only to describe the service the app connects to.
        </p>
      </details>
    </section>

    <!-- ------------------------------------------------------------ closing -->
    <section class="closing">
      <div>
        <h2>TorBuddy</h2>
        <p>Unofficial client · © 2026 Massimiliano Sartore</p>
        <p class="closing-links">
          <a href="/projects/torbuddy/privacy">Privacy policy</a>
          <span>·</span>
          <a href="/projects/torbuddy/terms">Terms</a>
        </p>
      </div>
      <div class="btn-row">
        <a
          class="btn btn-primary"
          href="https://play.google.com/store/apps/details?id=dev.msartore.torbuddy"
        >
          Get it on Google Play
        </a>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useHead } from "@unhead/vue";

const url = "https://msartore.dev/projects/torbuddy";
const playUrl =
  "https://play.google.com/store/apps/details?id=dev.msartore.torbuddy";

const title = "TorBuddy — an unofficial TorBox client for Android";
const description =
  "TorBuddy is an independent, unofficial Android client for TorBox: browse torrents, Usenet and web downloads in one adaptive grid, add magnet links and files, check the cache, stream with the built-in Media3 player and manage your account. Your API key stays in the Android Keystore.";

const faq = [
  {
    q: "Is TorBuddy free?",
    a: "Yes. The app is free and supported by Google AdMob advertising. Usage analytics and crash reports are optional, off by default, and can be changed in Settings → Privacy.",
  },
  {
    q: "Does TorBuddy provide or host downloads?",
    a: "No. TorBuddy is a client: it connects to your own TorBox account and shows what TorBox provides. It does not host, index or distribute content, and you need a TorBox account to use it.",
  },
  {
    q: "Where is my API key stored?",
    a: "The key is encrypted with AES-GCM using a key held by the Android Keystore, stored in the app's private space, and excluded from Android Auto Backup. It is sent only to the TorBox API over HTTPS.",
  },
  {
    q: "Which Android versions are supported?",
    a: "Android 7.0 and newer, on phones, tablets, foldables and wide windows. Navigation becomes a rail on larger screens, and rotation does not restart the current screen or playback.",
  },
  {
    q: "Does the player use third-party subtitle sites?",
    a: "No. The player reads the audio and subtitle tracks embedded in the file and sibling subtitle files from the same TorBox download. It never contacts a third-party subtitle provider.",
  },
  {
    q: "Is TorBuddy affiliated with TorBox?",
    a: "No. TorBuddy is an independent, unofficial client, not affiliated with, endorsed by, or sponsored by TorBox.",
  },
];

useHead({
  title,
  link: [{ rel: "canonical", href: url }],
  meta: [
    { name: "description", content: description },
    {
      name: "keywords",
      content:
        "TorBuddy, TorBox client, unofficial TorBox app, TorBox Android, torrent client Android, Usenet client Android, debrid client, magnet links, TorBox downloader",
    },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "msartore.dev" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: "https://msartore.dev/torbuddy/banner.png" },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "750" },
    {
      property: "og:image:alt",
      content: "TorBuddy banner showing the lime lightning buddy and the app home screen",
    },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://msartore.dev/torbuddy/banner.png" },
    {
      name: "twitter:image:alt",
      content: "TorBuddy banner showing the lime lightning buddy and the app home screen",
    },
  ],
  script: [
    {
      type: "application/ld+json",
      textContent: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MobileApplication",
        name: "TorBuddy",
        alternateName: "TorBuddy for TorBox",
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory: "Download manager client",
        operatingSystem: "Android 7.0 and up",
        installUrl: playUrl,
        image: "https://msartore.dev/torbuddy/icon.png",
        screenshot: [
          "https://msartore.dev/torbuddy/home.png",
          "https://msartore.dev/torbuddy/files.png",
          "https://msartore.dev/torbuddy/detail.png",
          "https://msartore.dev/torbuddy/add.png",
          "https://msartore.dev/torbuddy/account.png",
        ],
        description,
        author: { "@type": "Person", name: "Massimiliano Sartore" },
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        featureList: [
          "Torrents, Usenet and web downloads in one adaptive grid",
          "Add from a magnet link, .torrent, NZB file or hoster URL",
          "Check cached availability before adding a download",
          "Built-in Media3 player with embedded audio and subtitle tracks",
          "Picture-in-picture, gestures, speed and aspect controls",
          "Phone, tablet, foldable and landscape layouts without restarting playback",
          "Save finished files to the Downloads folder",
          "API key encrypted with the Android Keystore",
        ],
      }),
    },
    {
      type: "application/ld+json",
      textContent: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      }),
    },
    {
      type: "application/ld+json",
      textContent: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Projects", item: "https://msartore.dev/" },
          { "@type": "ListItem", position: 2, name: "TorBuddy", item: url },
        ],
      }),
    },
  ],
});
</script>

<style scoped lang="scss">
@font-face {
  font-family: "TorBuddy Display";
  src: url("/torbuddy/fonts/alata_regular.ttf") format("truetype");
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: "TorBuddy Sans";
  src: url("/torbuddy/fonts/instrument_sans_regular.ttf") format("truetype");
  font-weight: 400;
  font-display: swap;
}

@font-face {
  font-family: "TorBuddy Sans";
  src: url("/torbuddy/fonts/instrument_sans_medium.ttf") format("truetype");
  font-weight: 500;
  font-display: swap;
}

@font-face {
  font-family: "TorBuddy Sans";
  src: url("/torbuddy/fonts/instrument_sans_semibold.ttf") format("truetype");
  font-weight: 600;
  font-display: swap;
}

@font-face {
  font-family: "TorBuddy Sans";
  src: url("/torbuddy/fonts/instrument_sans_bold.ttf") format("truetype");
  font-weight: 700;
  font-display: swap;
}

.site.torbuddy {
  --accent: #68dba9;
  --accent-ink: #003825;
  --accent-wash: rgba(104, 219, 169, 0.12);
  --accent-2: #68dba9;
  --accent-2-wash: rgba(104, 219, 169, 0.28);
  --panel: #171d19;
  --panel-2: #1b211d;
  --line: #2b3530;
  --line-strong: #3d4a42;
  --text: #dee4de;
  --title: #f2f7f3;
  --dim: #bccac0;
  --mute: #8f9f95;
  margin-top: 30px;
  margin-bottom: 30px;
  border: 1px solid var(--line);
  border-radius: 32px;
  background:
    radial-gradient(120% 80% at 12% 0%, rgba(104, 219, 169, 0.1), transparent 58%),
    radial-gradient(90% 80% at 100% 100%, rgba(104, 219, 169, 0.06), transparent 60%),
    #0f1511;
  font-family: "TorBuddy Sans", var(--sans);
}

.torbuddy h1,
.torbuddy h2,
.torbuddy h3 {
  font-family: "TorBuddy Display", var(--sans);
  font-weight: 400;
  letter-spacing: -0.02em;
}

.torbuddy .brand-mark {
  width: 96px;
  height: 96px;
}

.torbuddy .eyebrow {
  color: var(--accent);
}

.torbuddy .hints li::before {
  background: var(--accent);
}

.torbuddy .btn {
  border-radius: 999px;
}

.torbuddy .btn-primary {
  border-color: transparent;
  background: var(--accent);
  color: var(--accent-ink);
}

.torbuddy .btn-primary:hover {
  background: #7ee8ba;
  color: var(--accent-ink);
}

.torbuddy .strip,
.torbuddy .closing {
  border-radius: 22px;
  background: var(--panel);
}

.torbuddy .also-grid .cell {
  border-radius: 22px;
  background: var(--panel);
}

.torbuddy .phone {
  padding: 8px;
  border-color: var(--line-strong);
  border-radius: 34px;
  background: linear-gradient(180deg, #1b211d, #0a0f0c);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.05) inset,
    0 28px 60px -30px rgba(0, 0, 0, 0.9);
}

.torbuddy .phone img {
  border-radius: 27px;
}

.torbuddy .closing-links a,
.torbuddy .strip a {
  color: var(--accent);
}

@media (max-width: 900px) {
  .site.torbuddy {
    margin: 0;
    border-right: 0;
    border-left: 0;
    border-radius: 0;
  }
}

/* hero: copy beside the phone */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(220px, 288px);
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}

.brand-mark {
  display: block;
  width: 88px;
  height: auto;
  margin-bottom: 18px;
  filter: drop-shadow(0 14px 30px rgba(0, 0, 0, 0.45));
}

.phone {
  margin: 0;
  justify-self: end;
  width: 100%;
  max-width: 288px;
  padding: 7px;
  border: 1px solid var(--line);
  border-radius: 30px;
  background: linear-gradient(180deg, #191c1b, #0b0d0c);
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.05) inset,
    0 28px 60px -30px rgba(0, 0, 0, 0.9);
}

.phone img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 24px;
}

.hero-phone {
  justify-self: center;
  margin-top: 14px;
}

/* provenance reads as a panel here, not a rule */
.strip {
  margin: clamp(48px, 7vw, 76px) 0;
  padding: 24px 28px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--panel);
}

/* feature rows hold a phone shot instead of a wide one */
.feature {
  grid-template-columns: minmax(0, 1fr) minmax(220px, 300px);
  gap: clamp(28px, 6vw, 84px);
  margin-top: 0;
  padding: clamp(34px, 5vw, 56px) 0;
  border-top: 1px solid var(--line);
}

.feature.is-reverse {
  grid-template-columns: minmax(220px, 300px) minmax(0, 1fr);
}

.feature.is-reverse .phone {
  justify-self: start;
}

.also {
  padding: clamp(40px, 6vw, 66px) 0;
  border-top: 1px solid var(--line);
}

.also-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
  margin-top: 22px;
}

.faq {
  padding: clamp(40px, 6vw, 66px) 0;
  border-top: 1px solid var(--line);
}

.closing-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.closing-links a {
  color: var(--accent-2);
  text-decoration: none;
  border-bottom: 1px solid var(--accent-2-wash);
}

@media (max-width: 900px) {
  .hero,
  .feature,
  .feature.is-reverse {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
  }

  .phone,
  .hero-phone,
  .feature.is-reverse .phone {
    justify-self: center;
    max-width: 236px;
  }

  .hero-phone {
    order: 2;
  }
}
</style>
