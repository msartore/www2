<template>
  <div class="site legal">
    <div class="prose">
  <h1>TorBuddy | Privacy Policy</h1>

  <p>
    This Privacy Policy applies to TorBuddy (the "Application"), an independent,
    unofficial Android client for TorBox, operated by Massimiliano Sartore (the
    "Service Provider"). The Application is provided at no cost and on an "AS
    IS" basis. TorBuddy is not affiliated with, endorsed by, or sponsored by
    TorBox.
  </p>

  <h2>Data Controller</h2>

  <p>
    Massimiliano Sartore acts as the Data Controller for the limited processing
    described in this policy.
  </p>
  <ul>
    <li>Name: Massimiliano Sartore</li>
    <li>Email: <a href="mailto:me@msartore.dev">me@msartore.dev</a></li>
    <li>Postal address: available upon request by email</li>
  </ul>

  <h2>Summary</h2>

  <p>
    TorBuddy has no account system of its own. You sign in with your own TorBox
    account, and the Application talks directly to the TorBox API. The Service
    Provider does not operate a server that receives your TorBox credentials,
    your transfers, or the files you download. Your API key is stored only on
    your device, encrypted with a key held by the Android Keystore, and Android
    Auto Backup is disabled for the Application.
  </p>
  <p>
    The Application does not sell your personal data. It is supported by
    advertising served by Google AdMob. Where required, ad consent is managed
    through Google's User Messaging Platform (UMP) before personalized ads are
    shown. Usage analytics and crash reports are provided by Google Firebase,
    are <strong>off by default</strong>, and run only if you turn them on during
    the first-run privacy choices or later in
    <strong>Settings → Privacy</strong>.
  </p>

  <h2>Signing in with your TorBox account</h2>

  <p>
    You can sign in in two ways: by approving a one-time device code in your
    browser, or by pasting an API key generated in your TorBox account settings.
    The Application never asks for your TorBox password. With the device-code
    method, TorBox shows a short code that you approve from your own browser
    session; the Application polls TorBox until the code is approved, expires,
    or is cancelled.
  </p>
  <p>
    Before an API key is stored, the Application validates it by requesting your
    TorBox profile. The key is then encrypted with AES-GCM using a key that
    never leaves the Android Keystore, and the encrypted value is kept in the
    Application's private storage. A pending device code is stored locally
    until it is approved, expires, or is cancelled. Signing out deletes the API
    key and any pending code from the device. It does not close your TorBox
    account or delete anything stored by TorBox.
  </p>
  <p>
    Because the Application sets <code>android:allowBackup="false"</code>, its
    private data - including the encrypted API key and local preferences - is
    not copied to Google Drive or transferred to another device by Android's
    backup services.
  </p>
  <p>
    When you open <strong>torbox.app</strong> to approve a device, change your
    plan, or manage your account, that website is operated by TorBox and is
    governed by TorBox's own privacy policy and terms.
  </p>

  <h2>Information sent to TorBox</h2>

  <p>
    TorBuddy is a client for a service you already have. Every action you take
    in the Application is sent directly to TorBox at
    <strong>api.torbox.app</strong> over HTTPS, authenticated with your API key.
    Depending on what you do, this includes:
  </p>
  <ul>
    <li>Your TorBox profile, plan, usage, cooldown, slot and referral data.</li>
    <li>
      Your transfer lists, item names, tags, file lists, hashes, trackers, peers,
      statuses and expiry dates.
    </li>
    <li>
      The magnet links, hoster URLs, <code>.torrent</code> files, <code>.nzb</code>
      files and cache checks you submit.
    </li>
    <li>
      Requests for playback, streaming and download links for files you choose.
    </li>
    <li>
      Your IP address and standard HTTP request metadata, as with any HTTPS
      request.
    </li>
  </ul>
  <p>
    TorBox processes this information as the provider of the TorBox service,
    under its own terms and privacy policy. The Service Provider does not
    receive, store, or have access to this data, and cannot view or manage your
    TorBox account or transfers.
  </p>

  <h2>What the Application processes on your device</h2>

  <ul>
    <li>
      <strong>Account credentials.</strong> The encrypted API key and any pending
      device code are kept in the Application's private storage, as described
      above.
    </li>
    <li>
      <strong>Preferences and privacy choices.</strong> Display settings, list
      filters, sort order, notification settings, the terms acceptance and its
      version, the two diagnostic choices and the last-seen notification
      identifier are stored locally. They are removed when you clear the
      Application's data or uninstall it.
    </li>
    <li>
      <strong>Clipboard suggestion.</strong> When you open the Add download
      sheet, the Application reads the clipboard once to see whether it contains
      a magnet link or a supported URL, and offers to paste it. It also reads the
      clipboard only when you tap <strong>Paste</strong> in the cache-check
      sheet. Values stay in memory while the sheet is open, are not stored, and
      are sent to TorBox only if you choose to submit them.
    </li>
    <li>
      <strong>Files you choose.</strong> A <code>.torrent</code> or
      <code>.nzb</code> file selected through the system file picker, or shared
      to the Application from another app, is read into memory, checked locally
      for its file type and a 10 MB limit, and uploaded to TorBox only when you
      confirm <strong>Send</strong>. The Application does not keep a copy of the
      file after the sheet is closed.
    </li>
    <li>
      <strong>Downloads.</strong> Files and ZIP archives you save are handed to
      Android's <strong>DownloadManager</strong> and written to the public
      <strong>Downloads</strong> folder. The Application does not keep a
      separate copy and cannot read other files in that folder. Progress and
      completion are reported by the system Download Manager.
    </li>
    <li>
      <strong>Notifications.</strong> On Android 13 and above the Application
      asks for notification permission after sign-in, or later from
      <strong>Settings → Notifications</strong>, so download progress and
      completion can be surfaced. Declining it does not prevent you from
      browsing or managing your transfers. While background notifications are
      enabled, the Application periodically contacts TorBox in the background to
      check for new notifications using the interval selected in
      <strong>Settings → Notifications</strong>; you can turn this off or change
      the interval there at any time.
    </li>
  </ul>

  <h2>Permissions</h2>

  <p>
    The Application declares the following permissions. None of them gives the
    Service Provider access to your device.
  </p>
  <ul>
    <li>
      <strong>INTERNET</strong>: connects to the TorBox API, streaming and
      download links, and the Google services described below.
    </li>
    <li>
      <strong>ACCESS_NETWORK_STATE</strong>: lets the Application detect whether
      a network is available before making a request.
    </li>
    <li>
      <strong>POST_NOTIFICATIONS</strong>: shows download notifications on
      Android 13 and above.
    </li>
    <li>
      <strong>WRITE_EXTERNAL_STORAGE</strong> (Android 9 and below only):
      allows a downloaded file to be saved to the public Downloads folder. On
      Android 10 and above, DownloadManager does not need this permission.
    </li>
  </ul>
  <p>
    The bundled Google SDKs declare additional permissions in the merged
    manifest, such as access to the advertising ID, app-install attribution,
    wake locks and ad-services APIs. Those permissions are used by the Google
    services described in this policy, not by the Service Provider. Firebase
    Analytics is configured not to collect the Android advertising ID. AdMob
    uses the Android advertising ID and app set ID for advertising as described
    below.
  </p>
  <p>
    The Application does not request access to precise location, contacts,
    calendar, SMS, call logs, the camera, the microphone, photos, health data,
    or your general file storage.
  </p>

  <h2>Third-party services (Google)</h2>

  <p>
    Firebase Analytics and Firebase Crashlytics are optional. Both are off
    until you enable them, either during the first-run privacy choices or later
    in <strong>Settings → Privacy</strong>, and you can turn either of them off
    again at any time there. When a choice is off, the corresponding SDK does
    not collect or upload data.
  </p>

  <h3>Firebase Analytics (optional, off by default)</h3>

  <p>
    When you enable usage analytics, Firebase may collect a Firebase
    installation identifier and app-instance identifier, the app version, the
    device model, the operating-system version, language and locale, your IP
    address (from which Google may derive an approximate, city-level location),
    install-referrer information, app lifecycle events such as first open,
    session start, app update and app removal, and the name of the app screen
    you open (for example Terms, Privacy, Sign in, Home, Files or Settings).
    Screen names are fixed labels; they never contain a transfer or file name.
    The Application may also record the diagnostic choices you made, so the
    effect of the privacy screen can be measured.
  </p>
  <p>
    The Application does not send your TorBox account details, your API key,
    transfer names, magnet links, file names, file contents, or your TorBox
    usage to Firebase Analytics. Firebase Analytics is configured not to
    collect the Android advertising ID. Event data is retained according
    to the Firebase project's Google Analytics settings, currently 2 months,
    after which it is deleted or aggregated.
  </p>

  <h3>Firebase Crashlytics (optional, off by default)</h3>

  <p>
    When you enable crash reports, Firebase Crashlytics collects crash logs,
    stack traces, diagnostic logs, the app version, device model,
    operating-system version, and a Firebase installation identifier so faults
    can be identified and fixed. Crash reports are used only for stability and
    debugging. They do not include your API key, TorBox account details,
    transfer names, magnet links, file names, or file contents. Crashlytics data
    is retained by Google for a limited period, currently 90 days, and is then
    deleted.
  </p>

  <h3>Google Mobile Ads (AdMob) and advertising</h3>

  <p>
    The Application displays advertising served by Google AdMob. To serve,
    personalize and measure ads, cap frequency and prevent invalid traffic and
    fraud, AdMob may collect and share:
  </p>
  <ul>
    <li>your Android advertising ID and app set ID;</li>
    <li>
      your IP address, from which Google may estimate your approximate,
      city-level location;
    </li>
    <li>
      device and operating-system information, such as the device model, OS
      version, app version, language and locale;
    </li>
    <li>
      app interactions and ad interactions, such as app launches, ad
      impressions, taps and video views;
    </li>
    <li>diagnostic information, such as crash logs, launch time and hang rate.</li>
  </ul>
  <p>
    AdMob may share this information with Google and its advertising partners
    under Google's policies. For ad serving, measurement and fraud prevention,
    Google and its partners may act as independent controllers under their own
    privacy policies. Where required, including in the European Economic Area,
    the United Kingdom and Switzerland, a Google-certified consent message is
    presented before personalized advertising and the use of advertising
    identifiers. Where Google's consent message applies, you can change or
    withdraw your consent at any time in
    <strong>Settings → Privacy → Advertising privacy</strong>. You can also reset
    or delete your advertising ID and opt out of personalized advertising in
    your Android settings. If you opt out of personalized ads, you may still see
    non-personalized ads that use limited data for frequency capping,
    measurement and fraud prevention.
  </p>

  <p>
    Google's privacy practices are described at
    <a
      href="https://policies.google.com/privacy"
      target="_blank"
      rel="noopener noreferrer"
      >Google's Privacy Policy</a
    >, with Firebase-specific information at
    <a
      href="https://firebase.google.com/support/privacy/"
      target="_blank"
      rel="noopener noreferrer"
      >Firebase Privacy and Security</a
    >
    and advertising information at
    <a
      href="https://policies.google.com/technologies/ads"
      target="_blank"
      rel="noopener noreferrer"
      >Google Advertising</a
    >.
  </p>

  <h2>What the Application does not do</h2>

  <ul>
    <li>It does not create an account for you or ask for your name or email.</li>
    <li>It does not collect precise or real-time location information.</li>
    <li>
      It does not read your contacts, messages, call logs, photos, camera or
      microphone.
    </li>
    <li>
      It does not track your browsing history or the other apps installed on
      your device.
    </li>
    <li>
      It does not sell your personal data or share it for payment. When ads are
      shown, AdMob may share ad-related identifiers as described above; you can
      opt out of personalized ads through the in-app consent choices where
      available and Android ad settings.
    </li>
    <li>
      It does not use automated decision-making that produces legal or
      similarly significant effects about you.
    </li>
    <li>
      It does not use artificial intelligence to process your data or provide
      its features.
    </li>
  </ul>

  <h2>Legal bases for processing</h2>

  <p>
    Where the EU GDPR, the UK GDPR or the Swiss Federal Act on Data Protection
    (FADP) applies, the Service Provider relies on the following lawful bases
    for the limited processing it performs:
  </p>
  <ul>
    <li>
      <strong>Consent</strong>: personalized advertising and the use of
      advertising identifiers and similar technologies through Google's consent
      message where required; usage analytics through Firebase Analytics; and
      crash reporting through Firebase Crashlytics. Analytics and crash reports
      are off by default and can be enabled or disabled at any time in
      <strong>Settings → Privacy</strong>. Ad consent choices can be changed
      through the consent options and your Android ad settings. You may withdraw
      consent at any time without affecting processing carried out before
      withdrawal.
    </li>
    <li>
      <strong>Legitimate interests</strong>: delivering non-personalized ads,
      frequency capping, ad measurement, preventing invalid traffic and fraud,
      keeping the Application secure, preventing abuse, and responding to
      messages you send, where those interests are not overridden by your
      rights.
    </li>
    <li>
      <strong>Legal obligation</strong>: where processing is required by
      applicable law or a lawful government request.
    </li>
  </ul>
  <p>
    You may object to processing based on legitimate interests at any time by
    contacting the Service Provider. Provision of personal data is not a
    statutory or contractual requirement, and you can use the core features of
    the Application without enabling analytics or crash reports.
  </p>

  <h2>Retention</h2>

  <ul>
    <li>
      The encrypted API key and any pending device code remain on your device
      until you sign out, clear the Application's data, or uninstall it. Other
      local preferences, privacy choices, notification settings and the terms
      acceptance remain until you clear the Application's data or uninstall the
      Application.
    </li>
    <li>
      Downloads you save remain in your device's Downloads folder until you
      delete them; the Application does not keep a copy.
    </li>
    <li>
      TorBox retains account and transfer data according to its own policies.
      Requests concerning that data must be made to TorBox.
    </li>
    <li>
      When usage analytics is enabled, Firebase Analytics event data is retained
      by Google for the period set in the Firebase project, currently 2 months,
      and is then deleted or aggregated.
    </li>
    <li>
      When crash reports are enabled, Firebase Crashlytics data is retained by
      Google for a limited period, currently 90 days, and is then deleted.
    </li>
    <li>
      When ads are shown, Google retains advertising and ad-interaction data
      according to its Privacy Policy and advertising retention schedules, after
      which it is deleted or anonymized.
    </li>
    <li>
      If you email the Service Provider, the correspondence is kept only as long
      as needed to handle your request, and longer where required by law.
    </li>
  </ul>

  <h2>Your rights and deletion requests</h2>

  <p>
    Depending on your location, including under the EU GDPR, the UK GDPR or the
    Swiss FADP, you may have the right to access, correct, delete, restrict, or
    object to the processing of your personal data, to receive a portable copy,
    to withdraw consent, and to lodge a complaint with a data-protection
    authority. You can exercise these rights by contacting
    <a href="mailto:me@msartore.dev">me@msartore.dev</a>, by changing the
    analytics and crash-report choices in <strong>Settings → Privacy</strong>,
    or, where Google requires a consent message, through
    <strong>Settings → Privacy → Advertising privacy</strong>.
    The Service Provider may ask you to verify your identity and will respond
    within the time required by law, generally one month.
  </p>
  <p>
    Because of how the Application works, here is what happens to your data:
  </p>
  <ul>
    <li>
      <strong>Data on your device.</strong> Signing out deletes the API key and
      pending device code. Clearing the Application's data or uninstalling it
      removes the remaining local data. Saved downloads stay in the Downloads
      folder until you delete them.
    </li>
    <li>
      <strong>Data held by TorBox.</strong> Your TorBox account, transfers and
      files are controlled by TorBox. The Service Provider cannot access or
      delete them; requests must be made to TorBox through its own privacy
      channels.
    </li>
    <li>
      <strong>Firebase Analytics and Crashlytics.</strong> Both are off unless
      you enable them. The Service Provider can see aggregate reports and crash
      groups and cannot identify you by name from them. Turning a choice off
      stops future collection. You can also ask the Service Provider to request
      deletion of data associated with your installation; Google's retention
      periods still apply.
    </li>
    <li>
      <strong>Advertising.</strong> AdMob data is held by Google. Where Google's
      consent message applies, you can change your consent choices in
      <strong>Settings → Privacy → Advertising privacy</strong>. You can also
      reset or delete your advertising ID and opt out of personalized
      advertising in Android settings, and ask Google or the Service Provider to
      delete or limit advertising data. Opting out of personalized ads does not
      remove all ads.
    </li>
    <li>
      <strong>Correspondence.</strong> Emails you send can be deleted on
      request, unless retention is required by law.
    </li>
  </ul>
  <p>
    If you believe your data-protection rights have been violated, you may
    complain to your local supervisory authority. Contact details for each
    country's authority are available on the
    <a
      href="https://edpb.ec.europa.eu/about-edpb/members_en"
      target="_blank"
      rel="noopener noreferrer"
      >European Data Protection Board website</a
    >. In the United Kingdom, you may contact the
    <a
      href="https://ico.org.uk"
      target="_blank"
      rel="noopener noreferrer"
      >Information Commissioner's Office</a
    >.
  </p>

  <h2>US State Privacy Rights</h2>

  <p>
    This section applies to residents of California and other US states with
    comprehensive privacy laws, where those laws apply. It describes the personal
    information the Service Provider processes and the rights you may have.
  </p>

  <h3>Categories of personal information</h3>

  <p>
    When you enable usage analytics or crash reports, or when the Application
    shows ads, the Service Provider and Google may process the following
    categories of personal information:
  </p>
  <ul>
    <li>
      <strong>Identifiers</strong>: a Firebase installation ID, an app-instance
      ID, an Android advertising ID, an app set ID, and your IP address.
    </li>
    <li>
      <strong>Internet or other electronic network activity information</strong>:
      app lifecycle events such as first open, session start, app update and app
      removal; the terms-acceptance and privacy-choice events; the name of the
      app screen you open; ad impressions, taps and video views; and, when crash
      reports are on, crash logs, stack traces and diagnostic logs.
    </li>
    <li>
      <strong>Device and app information</strong>: device model, operating-system
      version, app version, language and locale.
    </li>
    <li>
      <strong>Approximate location</strong>: a city-level location derived from
      your IP address by Google.
    </li>
  </ul>
  <p>
    The Service Provider does not collect categories such as government
    identifiers, financial account information, precise geolocation, biometric
    information, health information, or the contents of your TorBox transfers or
    messages sent through other apps. It does not use or disclose sensitive
    personal information for purposes that would trigger a right to limit under
    California law.
  </p>

  <h3>No sale; sharing for targeted advertising</h3>

  <p>
    The Service Provider does not sell personal information for money or other
    valuable consideration. When ads are shown, Google AdMob may share
    identifiers, approximate location, app interactions and diagnostics for
    cross-context behavioral advertising (targeted ads), ad measurement and
    fraud prevention. Under California law, that can amount to "sharing" for
    cross-context behavioral advertising even when no money changes hands.
  </p>
  <p>
    <strong>Do Not Sell or Share My Personal Information.</strong> The Service
    Provider does not sell personal information. Where Google's consent message
    applies (for example in the EEA, the UK or Switzerland, and any US state
    configured in AdMob), use the consent choices in
    <strong>Settings → Privacy → Advertising privacy</strong> to opt out of
    personalized advertising and ad-data sharing. You can also delete or reset
    your advertising ID and opt out of personalized ads in your Android
    settings; the Application and the Google Mobile Ads SDK honour those Android
    controls. You can also email
    <a href="mailto:me@msartore.dev">me@msartore.dev</a> to exercise a US privacy
    right. Because TorBuddy is an Android app and not a browser, it does not
    receive browser-based Global Privacy Control signals. If you opt out, you
    may still see non-personalized ads that use limited data for frequency
    capping, measurement and fraud prevention.
  </p>

  <h3>Your US privacy rights</h3>

  <p>Subject to applicable law and exceptions, you may have the right to:</p>
  <ul>
    <li>know whether and what personal information is processed, and access it;</li>
    <li>delete personal information the Service Provider holds about you;</li>
    <li>correct inaccurate personal information;</li>
    <li>
      opt out of the sale or sharing of personal information for targeted
      advertising through <strong>Settings → Privacy → Advertising
      privacy</strong> and your Android ad settings; opting out may still result
      in non-personalized ads;
    </li>
    <li>
      limit the use and disclosure of sensitive personal information (not
      currently applicable, as none is collected for those purposes);
    </li>
    <li>obtain a portable copy of your personal information where required; and</li>
    <li>
      not be discriminated against for exercising your privacy rights. The
      Service Provider will not deny you the Application, charge you a different
      price, or provide a different level of service because you exercised a
      privacy right.
    </li>
  </ul>

  <h3>Authorized agents and appeals</h3>

  <p>
    California residents may use an authorized agent to submit a request. The
    Service Provider may require written permission from you and may verify
    your identity, or the agent's authority, before acting. If you are in a
    state that provides an appeal right, such as Virginia, Colorado or Texas,
    and the Service Provider denies your request, you may appeal by emailing
    <a href="mailto:me@msartore.dev">me@msartore.dev</a> with "Privacy appeal" in
    the subject line. The Service Provider will respond within the time
    required by law and explain the outcome.
  </p>
  <p>
    To exercise any of these rights, email
    <a href="mailto:me@msartore.dev">me@msartore.dev</a>. The Service Provider
    will verify your request using the information it holds, typically
    installation-level identifiers or your email correspondence, and will
    respond within the applicable statutory period, generally 45 days and
    extendable where permitted. Because the Service Provider does not hold your
    name or TorBox account details, some requests are fulfilled through the
    in-app controls (change ad consent, turn off analytics or crash reports,
    sign out, uninstall) or by directing you to TorBox for account data.
  </p>

  <h2>Children</h2>

  <p>
    TorBuddy is not directed to anyone under 18. The Service Provider does not
    knowingly collect personal information from children in violation of
    applicable law.
    If you are a parent or guardian and believe a child has provided personal
    information, contact
    <a href="mailto:me@msartore.dev">me@msartore.dev</a> so that the necessary
    steps can be taken.
  </p>

  <h2>Security</h2>

  <p>
    The Application uses HTTPS for all network requests, encrypts the API key
    with AES-GCM through the Android Keystore, keeps its private data out of
    Android Auto Backup, and does not log your API key. Analytics and crash
    reporting start disabled, so they collect nothing until you opt in. No
    method of transmission or storage is completely secure, so the Service
    Provider cannot guarantee absolute security. If a breach affecting your
    rights and freedoms occurs, the Service Provider will notify the relevant
    authority and, where required, you, without undue delay.
  </p>

  <h2>International transfers</h2>

  <p>
    TorBox and Google may process data on servers outside your country,
    including in the United States, under their own transfer mechanisms. Where
    the EU GDPR, the UK GDPR or the Swiss FADP applies, Google relies on
    mechanisms such as the EU-US Data Privacy Framework, the UK Extension to
    that framework, Standard Contractual Clauses, the UK International Data
    Transfer Addendum, or other safeguards recognised under those laws.
  </p>

  <h2>Changes to this policy</h2>

  <p>
    This policy may be updated by posting a revised version on this page with a
    new effective date. Material changes will be identified in the Application
    or the store listing where required, and consent will be requested where the
    law requires it. Previous versions are available on request at
    <a href="mailto:me@msartore.dev">me@msartore.dev</a>.
  </p>

  <p>This Privacy Policy is effective as of 2026-12-15.</p>

  <h2>Contact</h2>

  <p>
    Massimiliano Sartore<br />
    Email: <a href="mailto:me@msartore.dev">me@msartore.dev</a><br />
    Italy; postal address available on request.
  </p>
  <p>
    Questions about this Privacy Policy, or requests concerning your data, may
    be sent to the address above.
  </p>
    </div>
  </div>
  </template>

<script setup>
import { useHead } from "@unhead/vue";

useHead({
  title: "Privacy Policy | TorBuddy",
  meta: [
    {
      name: "description",
      content:
        "Privacy policy for TorBuddy, an unofficial Android client for TorBox: local credentials, direct TorBox connections, optional Firebase diagnostics, and EU, UK, Swiss and US state privacy rights.",
    },
    { property: "og:title", content: "Privacy Policy | TorBuddy" },
    {
      property: "og:description",
      content:
        "Privacy policy for TorBuddy, an unofficial Android client for TorBox.",
    },
    { property: "og:type", content: "website" },
    {
      property: "og:url",
      content: "https://msartore.dev/projects/torbuddy/privacy",
    },
  ],
});
</script>
