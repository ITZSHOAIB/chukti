import { h } from "vue";
import DefaultTheme from "vitepress/theme";
import UnmaintainedNotice from "./UnmaintainedNotice.vue";
import "./override.css";

export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      "home-hero-before": () => h(UnmaintainedNotice, { class: "on-home" }),
      "doc-before": () => h(UnmaintainedNotice),
    }),
};
