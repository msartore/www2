<template>
  <div class="site torbuddy">
    <!-- ------------------------------------------------------------ hero -->
    <header class="hero">
      <div class="hero-copy">
        <h1>Your whole queue,<br />in your pocket.</h1>

        <p class="lead">
          Torbuddy is an independent, unofficial client for TorBox. Sign in with your own
          account and manage torrents, Usenet and web downloads from your phone — add links,
          check the cache, stream files and keep an eye on slots and usage. The app talks to
          TorBox directly; no developer server sits in the middle.
        </p>

        <div class="cta">
          <a
            class="btn btn-primary"
            href="https://play.google.com/store/apps/details?id=dev.msartore.torbuddy"
          >
            Get it on Google Play
            <span class="btn-note">Free · Android 7+</span>
          </a>
          <a class="btn" href="/projects/torbuddy/privacy">Privacy policy</a>
        </div>

        <ul class="hints">
          <li>Unofficial TorBox client</li>
          <li>Torrents · Usenet · Web</li>
          <li>No developer server</li>
        </ul>
      </div>

      <figure class="phone hero-phone">
        <img
          src="/torbuddy/home.png"
          width="620"
          height="1376"
          alt="Torbuddy home screen with combined throughput, active transfers, monthly and slot usage, and items ready on the cloud"
          fetchpriority="high"
        />
      </figure>
    </header>

    <!-- ------------------------------------------------------------ strip -->
    <section class="strip" aria-label="About the app">
      <p>
        Torbuddy is a client, not a service. It does not provide, host or index content:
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
          Torrents, Usenet and web downloads share one hub, with search, a status filter, tag
          filters and sorting. Select several items for resume, tag or delete, swipe for quick
          actions, and see cached, expiry and state badges at a glance.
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
          height="1376"
          loading="lazy"
          alt="Files screen with the All, Torrents, Usenet and Web selector, search, filter and sort controls, and a list of active and cached downloads"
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
          height="1376"
          loading="lazy"
          alt="Item detail screen showing progress, seeds and peers, ratio, availability, transfer metadata, tags and alternative hashes"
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
          height="1408"
          loading="lazy"
          alt="Add download sheet with the torrent, Usenet and web tabs, a magnet field, file picker and options for seeding, ZIP and queueing"
        />
      </figure>
    </section>

    <!-- ------------------------------------------------------------ account -->
    <section id="account" class="feature is-reverse">
      <div class="feature-copy">
        <p class="eyebrow">04 — Account</p>
        <h2>Your plan, without the dashboard.</h2>
        <p>
          See your plan, renewal, slots and usage, change plan in the browser, copy your
          referral code and manage notifications. The optional analytics and crash-report
          choices live here too, and logging out removes the API key from the device.
        </p>
        <ul class="ticks">
          <li>Plan, expiry, cooldown and extra slots</li>
          <li>Downloaded, uploaded, ratio and per-engine counts</li>
          <li>Referral code, account ID and TorBox settings</li>
          <li>Privacy choices and a clean logout</li>
        </ul>
      </div>
      <figure class="phone">
        <img
          src="/torbuddy/account.png"
          width="620"
          height="1376"
          loading="lazy"
          alt="Account screen with the profile card, plan and slot summary, change plan, details, usage and log out"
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
            Stream supported video in the built-in Media3 player, with HLS or a direct link,
            audio and subtitle tracks, and a hand-off to VLC, MX Player or another app.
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
        <summary>Is Torbuddy free?</summary>
        <p>
          Yes. The app is free and the current release does not display advertising. Usage
          analytics and crash reports are optional, off by default, and can be changed in
          Account → Privacy.
        </p>
      </details>
      <details>
        <summary>Does Torbuddy provide or host downloads?</summary>
        <p>
          No. Torbuddy is a client: it connects to your own TorBox account and shows what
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
          Android 7.0 and newer, on phones, tablets and foldables. The interface adapts to
          light and dark themes and to wider screens.
        </p>
      </details>
      <details>
        <summary>Is Torbuddy affiliated with TorBox?</summary>
        <p>
          No. Torbuddy is an independent, unofficial client. It is not affiliated with,
          endorsed by, or sponsored by TorBox. TorBox is a trademark of its respective owner
          and is used only to describe the service the app connects to.
        </p>
      </details>
    </section>

    <!-- ------------------------------------------------------------ closing -->
    <section class="closing">
      <div>
        <h2>Torbuddy</h2>
        <p>Unofficial client · © 2024–{{ year }} Massimiliano Sartore</p>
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

const year = new Date().getFullYear();
const url = "https://msartore.dev/projects/torbuddy";
const playUrl =
  "https://play.google.com/store/apps/details?id=dev.msartore.torbuddy";

const title = "Torbuddy — an unofficial TorBox client for Android";
const description =
  "Torbuddy is an independent, unofficial Android client for TorBox: browse torrents, Usenet and web downloads in one list, add magnet links and files, check the cache, stream with the built-in player and manage your account. Your API key stays in the Android Keystore.";

const faq = [
  {
    q: "Is Torbuddy free?",
    a: "Yes. The app is free and the current release does not display advertising. Usage analytics and crash reports are optional, off by default, and can be changed in Account → Privacy.",
  },
  {
    q: "Does Torbuddy provide or host downloads?",
    a: "No. Torbuddy is a client: it connects to your own TorBox account and shows what TorBox provides. It does not host, index or distribute content, and you need a TorBox account to use it.",
  },
  {
    q: "Where is my API key stored?",
    a: "The key is encrypted with AES-GCM using a key held by the Android Keystore, stored in the app's private space, and excluded from Android Auto Backup. It is sent only to the TorBox API over HTTPS.",
  },
  {
    q: "Which Android versions are supported?",
    a: "Android 7.0 and newer, on phones, tablets and foldables, with light and dark themes.",
  },
  {
    q: "Is Torbuddy affiliated with TorBox?",
    a: "No. Torbuddy is an independent, unofficial client, not affiliated with, endorsed by, or sponsored by TorBox.",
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
        "Torbuddy, TorBox client, unofficial TorBox app, TorBox Android, torrent client Android, Usenet client Android, debrid client, magnet links, TorBox downloader",
    },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: "msartore.dev" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: "https://msartore.dev/torbuddy/banner.png" },
    { property: "og:image:width", content: "1280" },
    { property: "og:image:height", content: "640" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: "https://msartore.dev/torbuddy/banner.png" },
  ],
  script: [
    {
      type: "application/ld+json",
      textContent: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "MobileApplication",
        name: "Torbuddy",
        alternateName: "Torbuddy for TorBox",
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory: "Download manager client",
        operatingSystem: "Android 7.0 and up",
        installUrl: playUrl,
        screenshot: [
          "https://msartore.dev/torbuddy/home.png",
          "https://msartore.dev/torbuddy/files.png",
          "https://msartore.dev/torbuddy/detail.png",
        ],
        description,
        author: { "@type": "Person", name: "Massimiliano Sartore" },
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
        featureList: [
          "Torrents, Usenet and web downloads in one filterable list",
          "Add from a magnet link, .torrent, NZB file or hoster URL",
          "Check cached availability before adding a download",
          "Resume, reannounce, stop seeding, tag, edit or delete transfers",
          "Stream supported video in the built-in player",
          "Save finished files to the Downloads folder",
          "Open magnet and .torrent links from other apps",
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
          { "@type": "ListItem", position: 2, name: "Torbuddy", item: url },
        ],
      }),
    },
  ],
});
</script>

<style scoped lang="scss">
/* hero: copy beside the phone */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(220px, 288px);
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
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
