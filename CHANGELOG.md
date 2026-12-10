# Changelog

All notable changes to the wf-tdm-brand extension. Bump `version` in `_extensions/WFRCAnalytics/wf-tdm-brand/_extension.yml` and add an entry here on every meaningful change.

**1.0.0** — First release: the WF-TDM brand, started from a copy of `WFRCAnalytics/wfrc-brand` 1.1.1.
- **Why.** WF-TDM documentation (calibration, releases, practice guide) is a joint WFRC and MAG product, so it carries the model's own brand instead of WFRC's.
- **Renamed.** The extension is `wf-tdm-brand`, installed at `_extensions/WFRCAnalytics/wf-tdm-brand/`. Formats are `wf-tdm-brand-html`, `-dashboard`, `-revealjs` and `-typst`; the shared config is `wf-tdm-shared.yml`; palette names, Sass variables, CSS classes and chart helpers use `wf-tdm` / `wf_tdm` / `wftdm` in place of `wfrc`.
- **Logos.** The `wf·tdm` wordmark and its mark replace the WFRC logo set (`large`/`medium`: wordmark; `small`: mark; color on light, white on dark). The navbar shows the full wordmark. The favicon is the mark, and the social card is the white wordmark on navy.
- **WFRC + MAG logos at the foot of the sidebar.** `assets/logo/partners/wfrc-mag-logos.png`, set as `website.sidebar.logo` in the starter `_quarto.yml`; `wf-tdm-overrides.scss` moves it below the menu of a docked sidebar at a quarter of the sidebar width, on a light chip in dark mode. Not set in `wf-tdm-shared.yml`: any `website.sidebar` key gives every page the sidebar layout.
- **Colors.** `wf-tdm-navy` is the logo navy `#385D90` (6.7:1 on white); bright blue stays `#0093C5`, which is the logo blue.
- **Navbar.** Reads "{wf·tdm logo} | SITE NAME" (no "ANALYTICS" label). The WFRC "Follow Us" social menu is removed.
- **Footer.** "© year WF-TDM · Wasatch Front Regional Council and Mountainland Association of Governments", with Contact and Terms of use.
- **Removed.** `scripts/update-sites.py` (the WFRC multi-site updater).
