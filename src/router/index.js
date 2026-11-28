import Home from "../views/Home.vue";
import Contact from "../views/Contact.vue";
import Donate from "../views/Donate.vue";
import Atagui from "../views/projects/ATA-GUI.vue";
import Ata from "../views/projects/ATA.vue";
import Ares from "../views/projects/Ares.vue";
import Apkm from "../views/projects/APKM.vue";
import OpenColorHub from "../views/projects/OpenColorHub.vue";
import Torbuddy from "../views/projects/Torbuddy.vue";
import NotFound from "../views/NotFound.vue";
import AresPrivacy from "../views/projects/privacy/Ares.vue";
import BCPrivacy from "../views/projects/privacy/Battery-Calibrator.vue";
import BCPTerms from "../views/projects/terms/Battery-Calibrator.vue";
import ATABTerms from "../views/projects/terms/ATA-Bridge.vue";
import ATABPrivacy from "../views/projects/privacy/ATA-Bridge.vue";
import ApkmPrivacy from "../views/projects/privacy/Apkm.vue";
import ApkmTerms from "../views/projects/terms/Apkm.vue";
import UGAudioPrivacy from "../views/projects/privacy/UGAudio.vue";
import UGAudioTerms from "../views/projects/terms/UGAudio.vue";
import TorbuddyPrivacy from "../views/projects/privacy/Torbuddy.vue";
import TorbuddyTerms from "../views/projects/terms/Torbuddy.vue";

export const routes = [
  { path: "/", component: Home },
  { path: "/contact", component: Contact },
  { path: "/projects/ata-gui", component: Atagui },
  { path: "/projects/ata", component: Ata },
  { path: "/projects/ares", component: Ares },
  { path: "/projects/apkm", component: Apkm },
  { path: "/projects/opencolorhub", component: OpenColorHub },
  { path: "/projects/torbuddy", component: Torbuddy },
  { path: "/donate", component: Donate },
  { path: "/projects/ares/privacy", component: AresPrivacy },
  { path: "/projects/battery-calibrator/privacy", component: BCPrivacy },
  { path: "/projects/battery-calibrator/terms", component: BCPTerms },
  { path: "/projects/ata-bridge/privacy", component: ATABPrivacy },
  { path: "/projects/ata-bridge/terms", component: ATABTerms },
  { path: "/projects/apkm/privacy", component: ApkmPrivacy },
  { path: "/projects/apkm/terms", component: ApkmTerms },
  { path: "/projects/ug-audio/privacy", component: UGAudioPrivacy },
  { path: "/projects/ug-audio/terms", component: UGAudioTerms },
  { path: "/projects/torbuddy/privacy", component: TorbuddyPrivacy },
  { path: "/projects/torbuddy/terms", component: TorbuddyTerms },
  {
    path: "/:catchAll(.*)*",
    component: NotFound,
  },
];
