# Changelog

All notable changes to the wf-tdm-brand extension. Bump `version` in `_extensions/WFRCAnalytics/wf-tdm-brand/_extension.yml` and add an entry here on every meaningful change.

**1.11.0** — A GitHub menu a private repository can turn off.
- **`WF_TDM_GITHUB_MENU`** (`scripts/github-repo.ts`): a site sets it in its `_environment` file. `repo` (default) points the menu at the site's repository, as before; `org` keeps it on the organization page without looking up the repository; `none` removes the menu. For a public site built from a private repository, whose links would otherwise 404.

**1.10.0** — Scorecard trend panels stay in line.
- **`.wf-tdm-sc-panel`** (`wf-tdm-report.scss`, scorecard): a fixed 320px width, so a long panel title can't widen its panel and push the next chart over; **`.wf-tdm-sc-panel-title`** wraps to two lines at most, with the room for two kept on every title so a row's charts stay level.

**1.9.0** — Scorecard checks that open in place.
- **`tr.wf-tdm-sc-expand` / `tr.wf-tdm-sc-detail`** (`wf-tdm-report.scss`, scorecard): a check's line in `.wf-tdm-sc-headline` is clickable and opens its groups in the row below, with a turning arrow (`.wf-tdm-sc-expand-arrow`, `.is-open`).
- **Fix:** `.wf-tdm-sc-headline`'s column widths apply to its own cells only, not to a table nested inside it.

**1.8.0** — Sensitivity tests as a grid and cards.
- **`.wf-tdm-sens-grid`** (`wf-tdm-report.scss`, Sensitivity): an overview table, one row per test with one status dot per result (`.wf-tdm-sens-dots`); a row is clickable and highlights on hover.
- **`.wf-tdm-sens-card`**: one `<details>` block per test, its results in a three-column `.wf-tdm-sens-table`, and the sources of its expectations folded in `.wf-tdm-sens-sources`.

**1.7.0** — Light orange status banner, written in Markdown.
- **`.wf-tdm-status-banner` around a block quote** (`wf-tdm-report.scss` section 8): a light orange background and an orange left edge, with a dark tint in dark mode (new palette colors `wf-tdm-draft` and `wf-tdm-night-draft`, role `$wf-tdm-draft`). A banner made from a callout looks the same as before. First used in the Practice Guide.

**1.6.0** — Status banner pinned under the header.
- **`.wf-tdm-status-banner`** and **`assets/js/status-banner.html`** (in `include-after-body` after `page-nav.html`, in both `_extension.yml` and `wf-tdm-shared.yml`): once a page's status disclaimer scrolls under the site header, a copy is pinned just below the header (`.wf-tdm-status-banner-pinned`, `wf-tdm-report.scss` section 8), cut to its first line with a **More** button (`.wf-tdm-status-banner-more`) that opens the whole text. The banner itself stays in place, so the page does not shift; the copy is `aria-hidden` and hidden in print. For the Practice Guide 1.5 disclaimers.

**1.5.0** — Map loading placeholders; previous / next links without a sidebar; chart legend title.
- **`.wf-tdm-legend` / `.wf-tdm-legend-title`** (`wf-tdm-report.scss` section 6): a small title above Plot's color swatches, for a report's own Legend() helper.
- **Map placeholders** (`wf-tdm-report.scss` section 6). A map cell marked `//| classes: wf-tdm-map-cell` shows a "Loading map…" box in its slot while it waits on data (Observable marks the pending slot `.observablehq--running`). A map container marked `.wf-tdm-map.is-loading` shows a small "Loading map…" pill until the site's OJS removes the class (on MapLibre's first `idle`). Both pulse gently, and not at all with reduced motion.
- **`assets/js/page-nav.html`**, in `include-after-body` with `a11y-fixes.html`: previous / next links at the foot of each page, in the order of the navbar's menus, with the menu's name above each title (`.wf-tdm-page-nav-section`). Quarto's own page navigation needs a sidebar; the script does nothing where Quarto already drew it or the page is in no menu.

**1.4.0** — Geography tables; quieter slider focus; chart legend titles fixed.
- **Fix: `.title` scoped to the page title** (`h1.title`, `.quarto-title .title`) in `wf-tdm-overrides.scss`. The bare `.title` rule (from wfrc-brand) also sized d3 color-legend titles (`<text class="title">`) at 2.25rem.
- **`.wf-tdm-geo-table`** (`wf-tdm-report.scss` section 6): one small table per county or region, its name in a vertical strip (`.wf-tdm-geo-table-label`) and a subtotal row (`tr.is-total`), both in a light-orange tint of the accent.
- **Run slider focus**: keyboard focus now turns the slider's thumb orange (the accent) with a soft ring, instead of drawing an outline around the whole slider.

**1.3.0** — Phase bands on the run slider.
- **`.wf-tdm-run-phases` / `.wf-tdm-run-phase`** (`wf-tdm-report.scss` section 2): labelled bands under the slider's tick labels, one per stretch of runs that share a phase; the selected run's band is highlighted (`.is-current`). Hidden on phones, like the tick labels.

**1.2.0** — Run slider; partner logos in the footer.
- **The run selector is a slider** (`.wf-tdm-run-slider`, in `wf-tdm-report.scss` section 2): step buttons and the run's ID, a track with one tick per run (release runs starred, `.wf-tdm-run-star`), tick labels, and the selected run's description, release and position to the right (`.wf-tdm-run-info`). A transparent native range input sits on the track, so keyboard, touch and screen readers get a real slider. `.wf-tdm-run-subnav-input` and `.wf-tdm-run-subnav-note` (the old dropdown) are removed.
- **Partner logos in the footer** (`.wf-tdm-partner-logos`, in `wf-tdm-overrides.scss`): for a site with top-bar menus and no sidebar, a span around the WFRC + MAG logos in `website.page-footer.center` sets them on a white chip.

**1.1.0** — Report components, moved here from WF-TDM-Calibration so every WF-TDM report site can use them.
- **New layer `assets/theme/wf-tdm-report.scss`**, after `wf-tdm-overrides.scss` in both theme lists (`_extension.yml` and `wf-tdm-shared.yml`): the run selector bar (`.wf-tdm-run-bar`, `.wf-tdm-run-subnav`), check status dots (`.wf-tdm-status-dot` with `.wf-tdm-status-good|watch|off|neutral|na`), the scorecard (`.wf-tdm-sc-*`) and its trends list (`.wf-tdm-sct-*`), step and section checks (`.wf-tdm-stepchk*`, `.wf-tdm-secchk*`), report tables (`.wf-tdm-cf-*`, `-ei-*`, `-sens-*`, `-vt-*`, `-inv-*`) and chart grids (`.wf-tdm-dumbbell-grid-2|3`, `.wf-tdm-segment-*`). Colors are roles, so all of it follows dark mode.
- **Status colors in `brand.yml`**: `wf-tdm-status-good|watch|off|neutral` (the same fills in both modes, each 3:1 or more against its glyph) and `wf-tdm-better|worse` with `-light` versions for dark mode. Roles `$wf-tdm-good`, `-watch`, `-off`, `-neutral` (each with `-ink`), `-better` and `-worse`; CSS variables `--wf-tdm-status-*`, `--wf-tdm-better`, `--wf-tdm-worse` and `--wf-tdm-line-strong` for OJS.
- **Test**: the shared theme lists the same layers as the extension's own format.

**1.0.0** — First release: the WF-TDM brand, started from a copy of `WFRCAnalytics/wfrc-brand` 1.1.1.
- **Why.** WF-TDM documentation (calibration, releases, practice guide) is a joint WFRC and MAG product, so it carries the model's own brand instead of WFRC's.
- **Renamed.** The extension is `wf-tdm-brand`, installed at `_extensions/WFRCAnalytics/wf-tdm-brand/`. Formats are `wf-tdm-brand-html`, `-dashboard`, `-revealjs` and `-typst`; the shared config is `wf-tdm-shared.yml`; palette names, Sass variables, CSS classes and chart helpers use `wf-tdm` / `wf_tdm` / `wftdm` in place of `wfrc`.
- **Logos.** The `wf·tdm` wordmark and its mark replace the WFRC logo set (`large`/`medium`: wordmark; `small`: mark; color on light, white on dark). The navbar shows the full wordmark. The favicon is the mark, and the social card is the white wordmark on navy.
- **WFRC + MAG logos at the foot of the sidebar.** `assets/logo/partners/wfrc-mag-logos.png`, set as `website.sidebar.logo` in the starter `_quarto.yml`; `wf-tdm-overrides.scss` moves it below the menu of a docked sidebar at a quarter of the sidebar width, on a light chip in dark mode. Not set in `wf-tdm-shared.yml`: any `website.sidebar` key gives every page the sidebar layout.
- **Colors.** `wf-tdm-navy` is the logo navy `#385D90` (6.7:1 on white); bright blue stays `#0093C5`, which is the logo blue.
- **Navbar.** Reads "{wf·tdm logo} | SITE NAME" (no "ANALYTICS" label). The WFRC "Follow Us" social menu is removed.
- **Footer.** "© year WF-TDM · Wasatch Front Regional Council and Mountainland Association of Governments", with Contact and Terms of use.
- **Removed.** `scripts/update-sites.py` (the WFRC multi-site updater).
