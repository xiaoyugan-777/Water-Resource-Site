"use strict";
(() => {
    const mount = document.querySelector("[data-case-study-explorer]");
    if (!mount)
        return;
    const root = mount;
    const scriptURL = document.currentScript.src;
    const logoURL = new URL("../images/oleson-lab-logo.png", scriptURL).href;
    const dataURLs = {
        coast: new URL("../data/hawaii-coast.geojson", scriptURL),
        areas: new URL("../data/nbs-areas.geojson", scriptURL),
        region: new URL("../data/nbs-map-region.geojson", scriptURL),
        areaIdMap: new URL("../data/nbs-area-id-map.json", scriptURL),
        papers: new URL("../data/nbs-papers.json", scriptURL),
        locations: new URL("../data/nbs-locations.json", scriptURL),
        paperLocations: new URL("../data/nbs-paper-locations.json", scriptURL),
        geoUnits: new URL("../data/nbs-geo-units.json", scriptURL),
        members: new URL("../data/nbs-geo-unit-members.json", scriptURL),
    };
    // Keep the catalogue and its location links on the same release in browsers
    // that retain older static assets from the former 50-paper version.
    ["papers", "locations", "paperLocations", "geoUnits", "members"].forEach((key) => dataURLs[key].searchParams.set("v", "161"));
    const rainfallURLs = {
        values: new URL("../data/rainfall-values.png", scriptURL),
        metadata: new URL("../data/rainfall-metadata.json", scriptURL),
        index: new URL("../data/rainfall-months.json", scriptURL),
    };
    const temperatureURLs = {
        index: new URL("../data/temperature-months.json", scriptURL),
    };
    const ISLE_TO_GEO = {
        Kauai: "geo_kauai",
        Niihau: "geo_niihau",
        Oahu: "geo_oahu",
        Molokai: "geo_molokai",
        Maui: "geo_maui",
        Lanai: "geo_lanai",
        kahoolawe: "geo_kahoolawe",
        Hawaii: "geo_hawaii_island",
    };
    const ISLAND_FILTER_ORDER = [
        "geo_kauai",
        "geo_niihau",
        "geo_oahu",
        "geo_molokai",
        "geo_lanai",
        "geo_kahoolawe",
        "geo_maui",
        "geo_hawaii_island",
        "geo_nwhi",
    ];
    const HAWAII_BOUNDS = [
        [18.75, -160.5],
        [22.45, -154.65],
    ];
    // Display names shown in the UI. The registry keeps "Hawaiʻi Island" to
    // disambiguate from the state, but in island lists the bare name reads better.
    const GEO_DISPLAY_NAMES = {
        geo_hawaii_island: "Hawaiʻi Island (Big Island)",
        geo_nwhi: "Northwestern Region",
    };
    const geoDisplayName = (geoID, fallback) => GEO_DISPLAY_NAMES[geoID] || fallback || geoID;
    root.innerHTML = `
    <header class="hx-fullscreen-bar">
      <div><span class="hx-eyebrow">HAWAIʻI • NATURE-BASED SOLUTIONS</span><h2>Case Study Explorer</h2></div>
    </header>
    <div class="hx-case-layout">
      <aside class="hx-case-nav" aria-label="Map regions">
        <div class="hx-case-brand"><img class="hx-case-logo" src="${logoURL}" alt="" /></div>
        <p class="hx-case-nav-kicker">HAWAIʻI</p>
        <h2>Case Study<br>Explorer</h2>
        <p class="hx-case-nav-copy">Nature-based solutions research across the Hawaiian archipelago.</p>
        <nav>
          <button type="button" class="is-active" data-main-islands><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m15 9-2 4-4 2 2-4Z"/></svg><span>Hawaiian Islands</span></button>
          <button type="button" disabled aria-describedby="case-climate-readiness" data-climate-nav="rainfall"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M7 14a4 4 0 1 1 1-8 5 5 0 0 1 9 1 3.5 3.5 0 0 1 0 7M7 17l-1 3M12 17l-1 3M17 17l-1 3"/></svg><span>Rainfall Map</span></button>
          <button type="button" disabled aria-describedby="case-climate-readiness" data-climate-nav="temperature"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M9 14V5a3 3 0 0 1 6 0v9a5 5 0 1 1-6 0Z"/><path d="M12 7v11M18 6h3M18 10h2"/></svg><span>Temperature Map</span></button>
        </nav>
        <div class="hx-case-nav-total"><strong data-total-papers>—</strong><span>research papers</span></div>
      </aside>

      <div class="hx-stage">
        <div class="hx-map-summary" id="case-climate-readiness" data-map-summary role="status">Loading case-study data… Rainfall and temperature maps will be available when loading finishes.</div>
        <div class="hx-canvas" aria-label="Interactive map of Hawaiʻi islands and NbS study areas"></div>
        <div class="hx-legend">
          <strong>Map layers</strong>
          <span><i class="hx-case-island-key"></i> Island · clickable</span>
          <span><i class="hx-case-area-key"></i> Area · clickable</span>
          <span><i class="hx-case-region-key"></i> Region · clickable</span>
          <span><i class="hx-case-site-key"></i> Study site · reference only</span>
          <span><i class="hx-case-schematic-key"></i> Schematic placement</span>
          <small>Only geography related to the filtered papers is shown.</small>
          <section class="hx-rainfall-info" data-rainfall-info aria-live="polite">
            <h3>Rainfall</h3>
            <p data-rainfall-location>Select a location</p>
            <b data-rainfall-value hidden></b>
            <small data-rainfall-meta>Loading monthly estimate…</small>
          </section>
        </div>
        <p class="hx-error" data-error hidden role="alert"></p>
      </div>

      <aside class="hx-sidebar hx-case-panel" aria-label="Case study filters and results">
        <div class="hx-case-tabs" role="tablist" aria-label="Explorer panel">
          <button type="button" class="is-active" role="tab" aria-selected="true" data-panel-tab="filters">Filter</button>
          <button type="button" role="tab" aria-selected="false" data-panel-tab="results">Data View</button>
        </div>
        <div class="hx-case-panel-scroll">
          <div data-panel="filters">
            <div data-nbs-filters>
            <div class="hx-case-panel-head">
              <div><p class="hx-eyebrow">REFINE RESULTS</p><h3>Filter Papers</h3></div>
            </div>
            <section class="hx-case-filters" aria-label="Paper filters">
              <div class="hx-filter-field">
                <span class="hx-filter-label">Island</span>
                <div class="hx-island-options" data-filter-islands role="group" aria-label="Select one or more islands">
                  <button type="button" class="is-active" data-island-option="" aria-pressed="true">All islands</button>
                </div>
              </div>
              <div class="hx-filter-field">
                <span class="hx-filter-label">NbS Type</span>
                <div class="hx-multi-options hx-nbs-options" data-filter-nbs role="group" aria-label="Select one or more NbS types">
                  <button type="button" class="is-active" data-nbs-option="" aria-pressed="true">All NbS types</button>
                </div>
              </div>
              <div class="hx-filter-field"><span class="hx-filter-label">Ecosystem Type</span><div class="hx-multi-options hx-ecosystem-options" data-filter-ecosystem><button type="button" class="is-active" data-ecosystem-option="" aria-pressed="true">All ecosystem types</button></div></div>
              <section class="hx-climate-conditions" aria-label="Climate Conditions">
                <h4>Climate Conditions</h4>
                <p>Case-level climate filtering requires verified site or area matching. No matching index is available yet; existing paper results remain unchanged.</p>
                <div class="hx-climate-condition" data-case-climate="rainfall"></div>
                <div class="hx-climate-condition" data-case-climate="temperature"></div>
                <p class="hx-climate-coverage" data-case-climate-coverage>161 papers available without climate conditions · 0 climate-matchable · 161 without verified climate matches.</p>
              </section>
            </section>
            <div class="hx-case-filter-actions">
              <button type="button" class="hx-case-reset" data-reset>Reset</button>
              <button type="button" class="hx-case-apply" data-apply-filters>Apply filters</button>
            </div>
            <p class="hx-case-hint">Select filters, then use Data View to inspect papers. Island, area and region polygons are clickable.</p>
            </div>
            <div data-climate-filters hidden>
              <div class="hx-case-panel-head"><div><p class="hx-eyebrow">HCDP CLIMATE DATA</p><h3 data-climate-title>Rainfall Data Filters</h3></div></div>
              <p class="hx-climate-status" data-climate-status role="status"></p>
              <div class="hx-filter-field"><label class="hx-filter-label" for="hx-climate-period">Time scale</label><select id="hx-climate-period" data-climate-period><option value="month">Monthly</option><option value="day">Daily</option></select></div>
              <div class="hx-filter-field"><label class="hx-filter-label" for="hx-climate-month" data-climate-date-label>Available month</label><select id="hx-climate-month" data-climate-month></select><input id="hx-climate-date" data-climate-date type="date" hidden></div>
              <div class="hx-climate-range" data-climate-range hidden></div>
              <p class="hx-climate-legend" data-climate-legend hidden></p>
              <p class="hx-climate-source" data-climate-source></p>
              <button type="button" class="hx-case-reset" data-climate-reset>Reset climate map filters</button>
              <button type="button" class="hx-climate-download" data-climate-download disabled>Download filtered rainfall CSV</button>
              <p class="hx-climate-source" data-climate-download-help></p>
            </div>
          </div>
          <div data-panel="results" hidden>
            <section class="hx-detail" data-selection aria-live="polite"></section>
            <section class="hx-case-results" aria-live="polite">
              <div class="hx-case-results-head"><h3>Case studies</h3><span data-result-count>Loading…</span></div>
              <div data-paper-results></div>
            </section>
            <p class="hx-disclaimer">Study-site markers are display-only. Papers without polygon geometry remain available here.</p>
          </div>
        </div>
      </aside>
    </div>
    <section class="hx-analytics" data-analytics aria-label="Research Evidence Matrix">
      <div class="hx-analytics-heading"><div><p class="hx-eyebrow">RESEARCH EVIDENCE / HAWAIʻI</p><h2>Evidence at a glance</h2></div><p data-matrix-summary></p></div>
      <div class="hx-analytics-steps">
        <label><span>Geographic scope</span><select data-matrix-scope aria-label="Geographic scope"></select></label>
        <label><span>Rows</span><select data-matrix-rows aria-label="Matrix rows"></select></label>
        <label><span>Columns</span><select data-matrix-columns aria-label="Matrix columns"></select></label>
      </div>
      <div class="hx-matrix-guide"><p class="hx-analytics-note">Unique papers at each intersection. Select a count to inspect the matching papers.</p><div class="hx-matrix-scale" aria-label="Circle color: lighter means fewer papers; darker means more papers"><span>Fewer papers</span><i aria-hidden="true"></i><span>More papers</span></div></div>
      <div class="hx-matrix-scroll" data-matrix-grid></div>
    </section>`;
    const evidenceOnly = root.hasAttribute('data-evidence-only');
    root.classList.toggle('hx-evidence-only', evidenceOnly);
    if (evidenceOnly) {
        const stage = root.querySelector('.hx-stage');
        stage.inert = true;
        stage.setAttribute('aria-hidden', 'true');
        root.querySelector('.hx-case-panel').hidden = true;
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'evidence-reset';
        reset.textContent = 'Reset view';
        root.querySelector('.hx-analytics-steps').append(reset);
        const note = document.createElement('p');
        note.className = 'evidence-count-note';
        note.textContent = 'Counts represent unique papers, not projects or measured benefits. A paper may appear in more than one category, so row and column totals are not additive.';
        root.querySelector('[data-matrix-grid]').after(note);
        reset.addEventListener('click', () => {
            if (!state)
                return;
            focus = null;
            matrixCell = null;
            appliedFilters = { islands: [], nbs: [], ecosystems: [] };
            matrixRows = 'nbs';
            matrixColumns = 'ecosystem';
            root.querySelector('[data-matrix-rows]').value = matrixRows;
            root.querySelector('[data-matrix-columns]').value = matrixColumns;
            render();
        });
    }
    if (!evidenceOnly)
        root.querySelector('[data-analytics]').hidden = true;
    if (!evidenceOnly) {
        root.querySelector('.hx-climate-conditions').hidden = true;
        const chrome = document.querySelector('.map-site-chrome');
        if (chrome)
            new ResizeObserver(() => root.style.setProperty('--case-chrome-height', `${chrome.getBoundingClientRect().height}px`)).observe(chrome);
        const legend = root.querySelector('.hx-legend');
        const disclosure = document.createElement('details');
        disclosure.className = 'case-map-key';
        const summary = document.createElement('summary');
        summary.textContent = 'Map layers';
        disclosure.append(summary);
        const legendBody = document.createElement('div');
        while (legend.firstChild)
            legendBody.append(legend.firstChild);
        disclosure.append(legendBody);
        legend.append(disclosure);
        const nav = root.querySelector('.hx-case-nav');
        nav.querySelectorAll('.hx-case-brand,.hx-case-nav-kicker,.hx-case-nav-copy,.hx-case-nav-total,h2').forEach(el => el.hidden = true);
        nav.insertAdjacentHTML('afterbegin', '<a class="map-rail-brand" href="../index.html" aria-label="Hawaiʻi NbS Hub home">HAWAIʻI<br>NBS<br>HUB</a>');
        root.classList.toggle('case-panel-hidden', window.matchMedia('(max-width: 760px)').matches);
        const panel = root.querySelector('.hx-case-panel');
        const close = document.createElement('button');
        close.type = 'button';
        close.className = 'case-panel-close';
        close.textContent = '×';
        close.setAttribute('aria-label', 'Close filters and results');
        panel.prepend(close);
        close.onclick = () => { root.classList.add('case-panel-hidden'); root.querySelector('.case-panel-reopen').focus(); };
        nav.querySelectorAll('button').forEach(button => button.addEventListener('click', () => root.classList.remove('case-panel-hidden')));
        const reopen = document.createElement('button');
        reopen.type = 'button';
        reopen.className = 'case-panel-reopen';
        reopen.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="currentColor"/><circle cx="16" cy="12" r="2" fill="currentColor"/><circle cx="10" cy="18" r="2" fill="currentColor"/></svg><span>Filters &amp; results</span>';
        reopen.onclick = () => root.classList.remove('case-panel-hidden');
        nav.append(reopen);
        const bottom = document.createElement('div');
        bottom.className = 'case-rail-bottom';
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'case-rail-reset';
        reset.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M4 10a8 8 0 1 1 2 8M4 4v6h6"/></svg><span>Reset</span>';
        reset.addEventListener('click', () => root.querySelector(mapMode === 'nbs' ? '[data-reset]' : '[data-climate-reset]').click());
        bottom.append(reset);
        nav.append(bottom);
    }
    const $ = (selector) => root.querySelector(selector);
    const error = $("[data-error]");
    const climateNavButtons = root.querySelectorAll("[data-climate-nav]");
    const mapSummary = $("[data-map-summary]");
    if (!window.L) {
        error.hidden = false;
        error.textContent = "The map library could not load. Check your connection and reload.";
        mapSummary.textContent = "Rainfall and temperature maps are unavailable because the map did not load.";
        return;
    }
    const map = L.map($(".hx-canvas"), {
        scrollWheelZoom: true,
        minZoom: 5,
        maxZoom: 14,
        zoomSnap: 0.25,
        zoomDelta: 0.5,
        zoomControl: false,
    });
    L.control.zoom({ position: "topright" }).addTo(map);
    L.control.scale({ imperial: true, metric: true }).addTo(map);
    const rainfallLocation = $("[data-rainfall-location]");
    const rainfallValue = $("[data-rainfall-value]");
    const rainfallMeta = $("[data-rainfall-meta]");
    const rainfallQuery = window.HCDPRainfall?.createRainfallQuery({
        metadataURL: rainfallURLs.metadata.href,
        rasterURL: rainfallURLs.values.href,
    });
    let rainfallSelectionID = 0;
    const formatRainfallPeriod = (period) => {
        const match = /^(\d{4})-(\d{2})$/.exec(String(period || ""));
        if (!match)
            return period || "Monthly rainfall";
        return new Intl.DateTimeFormat("en-US", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
        }).format(new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, 1)));
    };
    const updateRainfallMetadata = (metadata) => {
        const status = metadata.status ? ` · ${metadata.status}` : "";
        rainfallMeta.textContent = `${formatRainfallPeriod(metadata.period)} · HCDP · monthly estimate${status}, not real-time`;
    };
    rainfallQuery?.getMetadata()
        .then(updateRainfallMetadata)
        .catch(() => {
        rainfallMeta.textContent = "HCDP monthly estimate · metadata unavailable";
    });
    async function selectRainfallLocation({ lat, lng, label, approximate = false }) {
        const selectionID = ++rainfallSelectionID;
        rainfallValue.hidden = false;
        if (approximate) {
            rainfallLocation.textContent = label ? `Selected site: ${label}` : "Selected approximate site";
            rainfallValue.textContent = "Rainfall unavailable for approximate Study Site location";
            return;
        }
        const latitude = Number(lat);
        const longitude = Number(lng);
        const coordinateLabel = `${Math.abs(latitude).toFixed(2)}°${latitude >= 0 ? "N" : "S"}, ${Math.abs(longitude).toFixed(2)}°${longitude >= 0 ? "E" : "W"}`;
        rainfallLocation.textContent = label
            ? `Selected location: ${label} · ${coordinateLabel}`
            : `Selected location: ${coordinateLabel}`;
        rainfallValue.textContent = "Loading rainfall…";
        if (!rainfallQuery) {
            rainfallValue.textContent = "Rainfall data could not be loaded";
            return;
        }
        const result = await rainfallQuery.getRainfallAt(latitude, longitude);
        if (selectionID !== rainfallSelectionID)
            return;
        if ("metadata" in result)
            updateRainfallMetadata(result.metadata);
        if (result.status === "ok") {
            rainfallValue.textContent = `${result.value.toFixed(1)} ${result.metadata.unit}`;
        }
        else if (result.status === "out-of-bounds" || result.status === "no-data") {
            rainfallValue.textContent = "No rainfall data available";
        }
        else {
            console.error("Rainfall query failed", result.error);
            rainfallValue.textContent = "Rainfall data could not be loaded";
        }
    }
    // Shared interface for map clicks, Study Sites, and future filter controls.
    root.rainfall = Object.freeze({
        getRainfallAt: (lat, lng) => rainfallQuery?.getRainfallAt(lat, lng),
        selectRainfallLocation,
    });
    const caseSatellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", { maxZoom: 14, attribution: "Tiles © Esri, Maxar, Earthstar Geographics" }).addTo(map);
    map.attributionControl.addAttribution('<a href="https://planning.hawaii.gov/gis/">Hawaiʻi Statewide GIS</a>');
    function workspacePadding() {
        return !evidenceOnly && !root.classList.contains('case-panel-hidden') ? { paddingTopLeft: [Math.min(350, map.getSize().x * .42), 24], paddingBottomRight: [24, 24] } : { padding: [24, 24] };
    }
    function fitMainHawaiianIslands() {
        map.fitBounds(HAWAII_BOUNDS, { ...workspacePadding(), animate: false });
    }
    function fitSelectedIslands(islandIDs, animate = true) {
        if (!islandIDs.length || !state) {
            fitMainHawaiianIslands();
            return;
        }
        const bounds = L.latLngBounds([]);
        islandIDs.forEach((islandID) => {
            const unit = state.geoUnitById.get(islandID);
            const feature = unit?.geo_unit_type === "region"
                ? state.regionFeatureByGeo.get(islandID)
                : state.islandFeatureByGeo.get(islandID);
            if (feature)
                bounds.extend(L.geoJSON(feature).getBounds());
        });
        if (bounds.isValid()) {
            map.fitBounds(bounds, { ...workspacePadding(), maxZoom: islandIDs.length === 1 ? 9 : 8.5, animate });
        }
        else {
            fitMainHawaiianIslands();
        }
    }
    fitMainHawaiianIslands();
    map.createPane("caseIslands");
    map.getPane("caseIslands").style.zIndex = "410";
    map.createPane("caseRegions");
    map.getPane("caseRegions").style.zIndex = "415";
    map.createPane("caseAreas");
    map.getPane("caseAreas").style.zIndex = "420";
    map.createPane("caseSites");
    map.getPane("caseSites").style.zIndex = "430";
    const islandGroup = L.layerGroup().addTo(map);
    const areaGroup = L.layerGroup().addTo(map);
    const regionGroup = L.layerGroup().addTo(map);
    const siteGroup = L.layerGroup().addTo(map);
    let state;
    let focus = null;
    let matrixCell = null;
    let matrixRows = "nbs";
    let matrixColumns = "ecosystem";
    let matrixView = { rows: [], columns: [], cells: new Map(), rowTotals: new Map(), columnTotals: new Map(), represented: new Set() };
    let mapActivated = false;
    let appliedFilters = { islands: [], nbs: [], ecosystems: [] };
    let mapMode = "nbs";
    let activeCaseNav = "main";
    let climateOverlay = null;
    let climateRaster = null;
    let climateQuery = null;
    let rainfallMonths = [];
    let temperatureMonths = [];
    let temperatureCatalogPromise = null;
    let rainfallCatalogPromise = null;
    let hasRainfallArchive = false;
    let rainfallLoadID = 0;
    let climateLoadError = "";
    let climateRenderID = 0;
    let rainfallMax = 0;
    let climateMinimum = 0;
    let climateMaximum = 0;
    let lastCasePanel = "filters";
    let caseMapView = null;
    const climateMapState = {
        rainfall: { period: "month", date: "", min: null, max: null, rangeMonth: "" },
        temperature: { period: "month", date: "", min: null, max: null, rangeMonth: "" },
    };
    function caseClimateMarkup(label, unit) {
        return `<h5>${label} Range</h5><fieldset disabled><label>Time scale<select><option>Monthly</option><option>Daily</option></select></label><label>Date<input type="month"></label><div class="hx-climate-disabled-track">Range unavailable until verified case-level climate matches exist</div><div class="hx-climate-number-pair"><label>Minimum<input type="number" placeholder="Unavailable"></label><label>Maximum<input type="number" placeholder="Unavailable"></label></div></fieldset><small>${unit} · Unavailable: verified paper-to-climate matching index not yet prepared.</small>`;
    }
    $("[data-case-climate='rainfall']").innerHTML = caseClimateMarkup("Rainfall", "mm/day or mm/month");
    $("[data-case-climate='temperature']").innerHTML = caseClimateMarkup("Mean Temperature", "°C");
    async function loadRainfallCatalog() {
        if (!rainfallCatalogPromise) {
            rainfallCatalogPromise = fetch(rainfallURLs.index, { cache: "no-store" })
                .then(async (response) => {
                if (!response.ok)
                    throw new Error("Rainfall history index unavailable");
                const index = await response.json();
                if (!Array.isArray(index.months) || !index.months.length ||
                    index.months.some((month) => !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) ||
                    new Set(index.months).size !== index.months.length ||
                    index.latest !== index.months[0]) {
                    throw new Error("Rainfall history index is invalid");
                }
                hasRainfallArchive = true;
                return window.HCDPRainfall.syncMonths("rainfall", index.months);
            })
                .catch(async (error) => {
                console.warn("Rainfall history index unavailable; using current rainfall only", error);
                const metadata = await rainfallQuery.getMetadata();
                return [metadata.period];
            });
        }
        rainfallMonths = await rainfallCatalogPromise;
        const choices = $("[data-climate-month]");
        choices.replaceChildren(...rainfallMonths.map((month) => {
            const option = document.createElement("option");
            option.value = month;
            option.textContent = formatRainfallPeriod(month);
            return option;
        }));
        if (!rainfallMonths.includes(climateMapState.rainfall.date)) {
            climateMapState.rainfall.date = rainfallMonths[0];
        }
        choices.value = climateMapState.rainfall.date;
    }
    async function loadTemperatureCatalog() {
        if (!temperatureCatalogPromise) {
            temperatureCatalogPromise = fetch(temperatureURLs.index, { cache: "no-store" })
                .then(async (response) => {
                if (!response.ok)
                    throw new Error("Temperature archive not yet available");
                const index = await response.json();
                if (!Array.isArray(index.months) || !index.months.length ||
                    index.months.some((month) => !/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) ||
                    new Set(index.months).size !== index.months.length ||
                    index.latest !== index.months[0]) {
                    throw new Error("Temperature history index is invalid");
                }
                return window.HCDPRainfall.syncMonths("temperature", index.months);
            }).catch((error) => {
                console.warn("Verified HCDP mean temperature unavailable", error);
                return [];
            });
        }
        temperatureMonths = await temperatureCatalogPromise;
        const choices = $(`[data-climate-month]`);
        choices.replaceChildren(...temperatureMonths.map((month) => {
            const option = document.createElement("option");
            option.value = month;
            option.textContent = formatRainfallPeriod(month);
            return option;
        }));
        if (!temperatureMonths.includes(climateMapState.temperature.date)) {
            climateMapState.temperature.date = temperatureMonths[0] || "";
        }
        choices.value = climateMapState.temperature.date;
    }
    const decodeClimateValue = (pixels, offset, metadata) => {
        const raw = window.HCDPRainfall.decodeRGB(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
        return raw === null ? null : raw - (metadata.valueOffset || 0);
    };
    async function loadTemperatureMonth(month) {
        const loadID = ++rainfallLoadID;
        if (!temperatureMonths.includes(month))
            return;
        climateRaster = null;
        climateQuery = null;
        climateLoadError = "";
        if (climateOverlay) {
            map.removeLayer(climateOverlay);
            climateOverlay = null;
        }
        $(`[data-climate-status]`).textContent = `Loading verified HCDP mean temperature for ${formatRainfallPeriod(month)}…`;
        const base = window.HCDPRainfall.monthFolder("temperature", month, new URL(`../data/temperature-monthly/${month}/`, scriptURL));
        const query = window.HCDPRainfall.createRainfallQuery({
            metadataURL: new URL("temperature-metadata.json", base).href,
            rasterURL: new URL("temperature-values.png", base).href,
        });
        try {
            const raster = await query.getRaster();
            if (loadID !== rainfallLoadID || mapMode !== "temperature")
                return;
            if (raster.metadata.period !== month || raster.metadata.variable !== "monthly mean air temperature" ||
                raster.metadata.unit !== "°C" || raster.metadata.valueOffset !== 100) {
                throw new Error("Temperature raster metadata is incompatible");
            }
            climateQuery = query;
            climateRaster = raster;
            let min = Infinity;
            let max = -Infinity;
            for (let i = 0; i < raster.pixels.length; i += 4) {
                const value = decodeClimateValue(raster.pixels, i, raster.metadata);
                if (value !== null) {
                    min = Math.min(min, value);
                    max = Math.max(max, value);
                }
            }
            if (!Number.isFinite(min) || !Number.isFinite(max))
                throw new Error("No valid temperature cells");
            climateMinimum = Math.floor(min);
            climateMaximum = Math.ceil(max);
            const range = climateMapState.temperature;
            if (range.rangeMonth !== month || range.min === null || range.max === null) {
                range.min = climateMinimum;
                range.max = climateMaximum;
            }
            else {
                range.min = Math.max(climateMinimum, Math.min(climateMaximum, range.min));
                range.max = Math.max(range.min, Math.min(climateMaximum, range.max));
            }
            range.rangeMonth = month;
            setupClimateRange(climateMinimum, climateMaximum);
            updateClimateControls();
            map.fitBounds(raster.metadata.bounds, { padding: [16, 16], animate: false });
        }
        catch (error) {
            if (loadID !== rainfallLoadID || mapMode !== "temperature")
                return;
            console.error("Selected temperature month could not load", error);
            climateLoadError = `${formatRainfallPeriod(month)} mean temperature could not load. Other verified months remain selectable.`;
            updateClimateControls();
        }
    }
    async function loadRainfallMonth(month) {
        const loadID = ++rainfallLoadID;
        if (!rainfallMonths.includes(month))
            return;
        climateRaster = null;
        climateQuery = null;
        climateLoadError = "";
        if (climateOverlay) {
            map.removeLayer(climateOverlay);
            climateOverlay = null;
        }
        $("[data-climate-status]").textContent = `Loading verified HCDP rainfall for ${formatRainfallPeriod(month)}…`;
        const base = window.HCDPRainfall.monthFolder("rainfall", month, new URL(`../data/rainfall-monthly/${month}/`, scriptURL));
        const query = hasRainfallArchive
            ? window.HCDPRainfall.createRainfallQuery({
                metadataURL: new URL("rainfall-metadata.json", base).href,
                rasterURL: new URL("rainfall-values.png", base).href,
            })
            : rainfallQuery;
        try {
            const raster = await query.getRaster();
            if (loadID !== rainfallLoadID || mapMode !== "rainfall")
                return;
            if (raster.metadata.period !== month)
                throw new Error("Rainfall month does not match metadata");
            climateQuery = query;
            climateRaster = raster;
            let max = 0;
            for (let i = 0; i < raster.pixels.length; i += 4) {
                const value = window.HCDPRainfall.decodeRGB(raster.pixels[i], raster.pixels[i + 1], raster.pixels[i + 2]);
                if (value !== null && value > max)
                    max = value;
            }
            rainfallMax = max;
            const range = climateMapState.rainfall;
            if (range.rangeMonth !== month || range.min === null || range.max === null) {
                range.min = 0;
                range.max = Math.ceil(max);
            }
            else {
                range.min = Math.max(0, Math.min(Math.ceil(max), range.min));
                range.max = Math.max(range.min, Math.min(Math.ceil(max), range.max));
            }
            range.rangeMonth = month;
            setupClimateRange(max);
            updateClimateControls();
            map.fitBounds(raster.metadata.bounds, { padding: [16, 16], animate: false });
        }
        catch (error) {
            if (loadID !== rainfallLoadID || mapMode !== "rainfall")
                return;
            console.error("Selected rainfall month could not load", error);
            climateLoadError = `${formatRainfallPeriod(month)} rainfall could not load. Other verified months remain selectable.`;
            updateClimateControls();
        }
    }
    const rainfallReady = () => climateRaster && climateMapState.rainfall.period === "month"
        && climateMapState.rainfall.date === climateRaster.metadata.period
        && !climateRaster.metadata.valueOffset;
    const temperatureReady = () => climateRaster && climateMapState.temperature.period === "month"
        && climateMapState.temperature.date === climateRaster.metadata.period
        && climateRaster.metadata.variable === "monthly mean air temperature";
    function paintClimateRange() {
        if (!((mapMode === "rainfall" && rainfallReady()) ||
            (mapMode === "temperature" && temperatureReady())))
            return;
        const renderID = ++climateRenderID;
        const { metadata, pixels } = climateRaster;
        const { min, max } = climateMapState[mapMode];
        const canvas = document.createElement("canvas");
        canvas.width = metadata.width;
        canvas.height = metadata.height;
        const context = canvas.getContext("2d");
        const image = context.createImageData(metadata.width, metadata.height);
        const stops = mapMode === "rainfall"
            ? [[248, 250, 252], [179, 221, 235], [68, 166, 196], [34, 96, 151], [252, 187, 89], [188, 56, 50]]
            : [[48, 89, 145], [84, 153, 185], [204, 223, 205], [248, 199, 112], [218, 121, 71], [154, 61, 54]];
        let selected = 0;
        for (let offset = 0; offset < pixels.length; offset += 4) {
            const value = decodeClimateValue(pixels, offset, metadata);
            if (value === null || value < min || value > max)
                continue;
            selected++;
            const scaled = mapMode === "rainfall"
                ? Math.max(0, Math.min(5, value / 1000 * 5))
                : Math.max(0, Math.min(5, (value + 5) / 40 * 5));
            const low = Math.min(4, Math.floor(scaled));
            const fraction = scaled - low;
            for (let channel = 0; channel < 3; channel++) {
                image.data[offset + channel] = Math.round(stops[low][channel] * (1 - fraction) + stops[low + 1][channel] * fraction);
            }
            image.data[offset + 3] = 205;
        }
        if (renderID !== climateRenderID || !((mapMode === "rainfall" && rainfallReady()) ||
            (mapMode === "temperature" && temperatureReady())))
            return;
        context.putImageData(image, 0, 0);
        const bounds = L.latLngBounds(metadata.bounds);
        if (climateOverlay)
            map.removeLayer(climateOverlay);
        climateOverlay = L.imageOverlay(canvas.toDataURL("image/png"), bounds, { opacity: 0.9, interactive: false }).addTo(map);
        $("[data-climate-status]").textContent = `${selected.toLocaleString()} of ${metadata.validPixels.toLocaleString()} valid raster cells shown in the selected range. Outside-range cells are hidden.`;
    }
    function updateClimateControls() {
        const mode = mapMode;
        const filters = climateMapState[mode];
        const available = (mode === "rainfall" && rainfallReady()) ||
            (mode === "temperature" && temperatureReady());
        $("[data-climate-title]").textContent = mode === "rainfall" ? "Rainfall Data Filters" : "Temperature Data Filters";
        $("[data-climate-period]").value = filters.period;
        const monthSelect = $("[data-climate-month]");
        const dateInput = $("[data-climate-date]");
        const useMonths = filters.period === "month" &&
            (mode === "rainfall" ? rainfallMonths.length > 0 : temperatureMonths.length > 0);
        monthSelect.hidden = !useMonths;
        monthSelect.value = useMonths ? filters.date : "";
        dateInput.hidden = useMonths;
        dateInput.type = filters.period === "day" ? "date" : "month";
        dateInput.value = filters.date;
        const dateLabel = $("[data-climate-date-label]");
        dateLabel.textContent = useMonths ? "Available month" : filters.period === "day" ? "Date" : "Month";
        dateLabel.htmlFor = useMonths ? "hx-climate-month" : "hx-climate-date";
        dateInput.disabled = !useMonths && mode === "temperature";
        $("[data-climate-range]").hidden = !available;
        if (available && !$("[data-climate-min-slider]")) {
            setupClimateRange(mode === "rainfall" ? 0 : climateMinimum, mode === "rainfall" ? rainfallMax : climateMaximum);
        }
        if (mode === "temperature" && !available) {
            $("[data-climate-range]").hidden = false;
            $("[data-climate-range]").innerHTML = `<span class="hx-filter-label">Mean Temperature Range · °C</span><div class="hx-climate-disabled-track" aria-label="Temperature range unavailable">Range unavailable until a verified mean-temperature raster is loaded</div><div class="hx-climate-number-pair"><label>Minimum · °C<input type="number" placeholder="Unavailable" disabled></label><label>Maximum · °C<input type="number" placeholder="Unavailable" disabled></label></div>`;
        }
        $("[data-climate-legend]").hidden = !available;
        if (mode === "temperature" && !available) {
            $("[data-climate-legend]").hidden = false;
            $("[data-climate-legend]").textContent = "Temperature legend unavailable until a verified mean-temperature raster is loaded.";
        }
        $("[data-climate-download]").disabled = !available;
        $("[data-climate-download]").textContent = mode === "rainfall" ? "Download filtered rainfall CSV"
            : available ? "Download filtered temperature CSV" : "Download temperature data · unavailable";
        $("[data-climate-download-help]").textContent = available
            ? "CSV contains valid raster cell centers within the current map view and selected range, with time, units, source and raster metadata. Outside-range cells are hidden on the map, not counted as papers."
            : "Download unavailable until a verified raster is loaded.";
        if (available) {
            const { min, max } = filters;
            const isRainfall = mode === "rainfall";
            const unit = isRainfall ? "mm/month" : "°C";
            $("[data-climate-legend]").innerHTML = `<span>Lower ${isRainfall ? "rainfall" : "temperature"}</span><i aria-hidden="true"></i><span>Higher ${isRainfall ? "rainfall" : "temperature"}</span><small>Raster colors show ${isRainfall ? "monthly cumulative rainfall" : "monthly mean air temperature"}; ${min.toFixed(1)}–${max.toFixed(1)} ${unit} is displayed.</small>`;
            const months = isRainfall ? rainfallMonths : temperatureMonths;
            $("[data-climate-source]").textContent = `${formatRainfallPeriod(climateRaster.metadata.period)} · ${climateRaster.metadata.dataset} · ${climateRaster.metadata.status || "status not specified"} · ${climateRaster.metadata.source}. ${months.length} verified month${months.length === 1 ? "" : "s"} available.`;
            paintClimateRange();
            $("[data-map-summary]").textContent = `HCDP statewide ${isRainfall ? "rainfall" : "mean temperature"} · ${formatRainfallPeriod(climateRaster.metadata.period)} · ${isRainfall ? "monthly total (mm)" : "monthly mean (°C)"}`;
        }
        else {
            if (climateOverlay) {
                map.removeLayer(climateOverlay);
                climateOverlay = null;
            }
            $("[data-climate-status]").textContent = mode === "temperature"
                ? climateLoadError || "Unavailable: no verified HCDP mean-temperature raster for this selection. No temperature values are displayed."
                : climateLoadError || "Unavailable for this selection. Choose a verified month from the list; daily rainfall has not been integrated.";
            $("[data-climate-source]").textContent = mode === "temperature"
                ? `Target variable: monthly mean air temperature (°C). ${temperatureMonths.length} verified monthly period(s) available; daily data not integrated.`
                : `Available monthly periods: ${rainfallMonths.length ? `${formatRainfallPeriod(rainfallMonths.at(-1))}–${formatRainfallPeriod(rainfallMonths[0])}` : "loading"} · monthly cumulative rainfall (mm/month) · HCDP.`;
            $("[data-map-summary]").textContent = `${mode === "rainfall" ? "Rainfall" : "Mean temperature"} map · data unavailable for this selection`;
        }
    }
    async function activateMapMode(mode) {
        if (mapMode !== mode)
            ++rainfallLoadID;
        if (mapMode === "nbs" && mode !== "nbs") {
            caseMapView = { center: map.getCenter(), zoom: map.getZoom() };
        }
        mapMode = mode;
        root.dataset.mapMode = mode;
        $("[data-nbs-filters]").hidden = mode !== "nbs";
        $("[data-climate-filters]").hidden = mode === "nbs";
        $(".hx-case-tabs").hidden = mode !== "nbs";
        $(".hx-legend").hidden = mode !== "nbs";
        $("[data-analytics]").hidden = mode !== "nbs";
        $("[data-panel='results']").hidden = mode !== "nbs";
        $("[data-panel='filters']").hidden = false;
        root.querySelectorAll(".hx-case-nav nav button").forEach((button) => {
            const active = mode === "nbs"
                ? button.hasAttribute("data-main-islands")
                : button.dataset.climateNav === mode;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));
        });
        if (mode === "nbs") {
            if (climateOverlay) {
                map.removeLayer(climateOverlay);
                climateOverlay = null;
            }
            render();
            if (caseMapView)
                map.setView(caseMapView.center, caseMapView.zoom, { animate: false });
            showPanel(lastCasePanel);
        }
        else {
            islandGroup.clearLayers();
            areaGroup.clearLayers();
            regionGroup.clearLayers();
            siteGroup.clearLayers();
            $("[data-map-summary]").textContent = `HCDP ${mode === "rainfall" ? "rainfall" : "mean temperature"} map · loading verified monthly data…`;
            if (mode === "rainfall" || mode === "temperature") {
                try {
                    if (mode === "rainfall")
                        await loadRainfallCatalog();
                    else
                        await loadTemperatureCatalog();
                    if (mapMode !== mode)
                        return;
                    const selected = climateMapState[mode];
                    const ready = mode === "rainfall" ? rainfallReady() : temperatureReady();
                    if (selected.period === "month" && selected.date && !ready) {
                        if (mode === "rainfall")
                            await loadRainfallMonth(selected.date);
                        else
                            await loadTemperatureMonth(selected.date);
                    }
                }
                catch (caught) {
                    console.error("Climate map could not load", caught);
                    updateClimateControls();
                    $("[data-climate-status]").textContent = "Climate data could not load. Existing case-study rainfall lookup is unchanged.";
                    return;
                }
            }
            if (mapMode !== mode)
                return;
            updateClimateControls();
            const ready = mode === "rainfall" ? rainfallReady() : temperatureReady();
            $("[data-map-summary]").textContent = ready
                ? `HCDP statewide ${mode === "rainfall" ? "rainfall" : "mean temperature"} · ${formatRainfallPeriod(climateRaster.metadata.period)} · ${mode === "rainfall" ? "monthly total (mm)" : "monthly mean (°C)"}`
                : `${mode === "rainfall" ? "Rainfall" : "Mean temperature"} map · data unavailable for this selection`;
            if (ready)
                map.fitBounds(climateRaster.metadata.bounds, { padding: [16, 16], animate: false });
        }
        requestAnimationFrame(() => map.invalidateSize({ pan: false }));
    }
    function setupClimateRange(minimum, maximum = null) {
        if (maximum === null) {
            maximum = minimum;
            minimum = 0;
        }
        const floor = Math.floor(minimum);
        const ceiling = Math.max(floor + 1, Math.ceil(maximum));
        const host = $("[data-climate-range]");
        const label = mapMode === "rainfall" ? "Rainfall range · mm/month" : "Mean temperature range · °C";
        const unit = mapMode === "rainfall" ? "mm/month" : "°C";
        host.innerHTML = `<span class="hx-filter-label">${label}</span>
      <div class="hx-climate-dual"><input type="range" min="${floor}" max="${ceiling}" step="0.1" data-climate-min-slider aria-label="Minimum ${label}"><input type="range" min="${floor}" max="${ceiling}" step="0.1" data-climate-max-slider aria-label="Maximum ${label}"></div>
      <div class="hx-climate-number-pair"><label>Minimum · ${unit}<input type="number" min="${floor}" max="${ceiling}" step="0.1" data-climate-min-number></label><label>Maximum · ${unit}<input type="number" min="${floor}" max="${ceiling}" step="0.1" data-climate-max-number></label></div>`;
        const controls = ["min", "max"].flatMap((key) => [host.querySelector(`[data-climate-${key}-slider]`), host.querySelector(`[data-climate-${key}-number]`)]);
        const sync = () => {
            const values = climateMapState[mapMode];
            controls[0].value = controls[1].value = String(values.min ?? "");
            controls[2].value = controls[3].value = String(values.max ?? "");
        };
        controls.forEach((control, index) => control.addEventListener("input", () => {
            const key = index < 2 ? "min" : "max";
            const raw = Number(control.value);
            if (!Number.isFinite(raw))
                return;
            const values = climateMapState[mapMode];
            values[key] = Math.max(floor, Math.min(ceiling, raw));
            if (values.min > values.max)
                values[index < 2 ? "max" : "min"] = values[key];
            sync();
            updateClimateControls();
        }));
        sync();
    }
    function downloadClimateCSV() {
        if (!((mapMode === "rainfall" && rainfallReady()) ||
            (mapMode === "temperature" && temperatureReady())))
            return;
        const { metadata, pixels } = climateRaster;
        const selected = climateMapState[mapMode];
        const [[south, west], [north, east]] = metadata.bounds;
        const view = map.getBounds();
        const lines = ["latitude,longitude,period,variable,value,unit,source,status,raster_width,raster_height,cell_width_degrees,cell_height_degrees,bounds_west,bounds_south,bounds_east,bounds_north,nodata_rule"];
        const source = `"${String(metadata.source).replaceAll('"', '""')}"`;
        for (let y = 0; y < metadata.height; y++) {
            const lat = north - (y + 0.5) * (north - south) / metadata.height;
            if (lat < view.getSouth() || lat > view.getNorth())
                continue;
            for (let x = 0; x < metadata.width; x++) {
                const lng = west + (x + 0.5) * (east - west) / metadata.width;
                if (lng < view.getWest() || lng > view.getEast())
                    continue;
                const offset = (y * metadata.width + x) * 4;
                const value = decodeClimateValue(pixels, offset, metadata);
                if (value === null || value < selected.min || value > selected.max)
                    continue;
                const isRainfall = mapMode === "rainfall";
                lines.push(`${lat.toFixed(6)},${lng.toFixed(6)},${metadata.period},${isRainfall ? "monthly cumulative rainfall" : "monthly mean air temperature"},${value.toFixed(1)},${isRainfall ? "mm/month" : "°C"},${source},${metadata.status || "unspecified"},${metadata.width},${metadata.height},${((east - west) / metadata.width).toFixed(8)},${((north - south) / metadata.height).toFixed(8)},${west},${south},${east},${north},"encoded 0 means missing; omitted from CSV"`);
            }
        }
        const csv = lines.join("\r\n");
        const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = `hcdp-${mapMode}-${metadata.period}-visible-range.csv`;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
    $("[data-climate-period]").addEventListener("change", (event) => {
        const values = climateMapState[mapMode];
        values.period = event.target.value;
        values.date = values.period === "month"
            ? (mapMode === "rainfall" ? rainfallMonths[0] : temperatureMonths[0]) || "" : "";
        updateClimateControls();
        if (values.period === "month" && values.date) {
            if (mapMode === "rainfall")
                loadRainfallMonth(values.date);
            else
                loadTemperatureMonth(values.date);
        }
    });
    $("[data-climate-month]").addEventListener("change", (event) => {
        climateMapState[mapMode].date = event.target.value;
        if (mapMode === "rainfall")
            loadRainfallMonth(event.target.value);
        else
            loadTemperatureMonth(event.target.value);
    });
    $("[data-climate-date]").addEventListener("change", (event) => {
        climateMapState[mapMode].date = event.target.value;
        updateClimateControls();
    });
    $("[data-climate-reset]").addEventListener("click", () => {
        const values = climateMapState[mapMode];
        values.period = "month";
        values.date = (mapMode === "rainfall" ? rainfallMonths[0] : temperatureMonths[0]) || "";
        if (climateRaster && ((mapMode === "rainfall" && rainfallReady()) ||
            (mapMode === "temperature" && temperatureReady()))) {
            values.min = mapMode === "rainfall" ? 0 : climateMinimum;
            let max = 0;
            const pixels = climateRaster.pixels;
            for (let i = 0; i < pixels.length; i += 4) {
                const v = decodeClimateValue(pixels, i, climateRaster.metadata);
                if (v !== null && v > max)
                    max = v;
            }
            values.max = mapMode === "rainfall" ? Math.ceil(max) : climateMaximum;
            setupClimateRange(values.min, values.max);
        }
        updateClimateControls();
        if (values.date && !((mapMode === "rainfall" && rainfallReady()) ||
            (mapMode === "temperature" && temperatureReady()))) {
            if (mapMode === "rainfall")
                loadRainfallMonth(values.date);
            else
                loadTemperatureMonth(values.date);
        }
    });
    $("[data-climate-download]").addEventListener("click", downloadClimateCSV);
    function showPanel(name) {
        if (evidenceOnly)
            root.querySelector('.hx-case-panel').hidden = name !== 'results';
        else
            root.classList.remove('case-panel-hidden');
        if (mapMode === "nbs")
            lastCasePanel = name;
        root.querySelectorAll("[data-panel]").forEach((panel) => {
            panel.hidden = panel.dataset.panel !== name;
        });
        root.querySelectorAll("[data-panel-tab]").forEach((tab) => {
            const active = tab.dataset.panelTab === name;
            tab.classList.toggle("is-active", active);
            tab.setAttribute("aria-selected", String(active));
        });
    }
    root.querySelectorAll("[data-panel-tab]").forEach((tab) => {
        tab.addEventListener("click", () => showPanel(tab.dataset.panelTab));
    });
    const escapeHTML = (value) => String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
    const unique = (values) => [...new Set(values.filter(Boolean))];
    const OXFORD_NBS_TYPES = ["Protection", "Restoration", "Management", "Created habitats", "Food production"];
    const interventionTypes = (paper) => Array.isArray(paper.intervention_types)
        ? unique(paper.intervention_types) : [];
    const ecosystemTypes = (paper) => Array.isArray(paper.ecosystem_types)
        ? unique(paper.ecosystem_types) : [];
    function addOptions(select, values, sort = true) {
        const options = sort
            ? [...values].sort((a, b) => a.label.localeCompare(b.label))
            : values;
        options.forEach(({ value, label }) => select.add(new Option(label, value)));
    }
    function paperCovers(paperID) {
        return state.coversByPaper.get(String(paperID)) || new Set();
    }
    function filteredPaperIds() {
        const islandIDs = appliedFilters.islands;
        const nbsTypes = appliedFilters.nbs;
        const ecosystems = appliedFilters.ecosystems;
        return new Set(state.papers
            .filter((paper) => {
            const covers = paperCovers(paper.paper_id);
            return ((!islandIDs.length || islandIDs.some((islandID) => covers.has(islandID))) &&
                (!nbsTypes.length || nbsTypes.some((value) => interventionTypes(paper).includes(value))) &&
                (!ecosystems.length || ecosystems.some((value) => ecosystemTypes(paper).includes(value))));
        })
            .map((paper) => String(paper.paper_id)));
    }
    function focusPaperIds(filteredIDs) {
        if (!focus)
            return filteredIDs;
        const related = new Set(state.papers
            .filter((paper) => {
            const pid = String(paper.paper_id);
            if (!filteredIDs.has(pid))
                return false;
            if (focus.type === "geo")
                return paperCovers(pid).has(focus.id);
            const rows = state.rowsByPaper.get(pid) || [];
            return rows.some((row) => row.area_id === focus.id);
        })
            .map((paper) => String(paper.paper_id)));
        return related;
    }
    const MATRIX_AXES = {
        nbs: { label: "NbS Type", values: interventionTypes },
        ecosystem: { label: "Ecosystem Type", values: ecosystemTypes },
        year: { label: "Publication Year", values: (paper) => paper.Year ? [String(paper.Year)] : [] },
    };
    const matrixKey = (row, column) => `${row}\u0000${column}`;
    const axisValues = (paper, axis) => unique(MATRIX_AXES[axis].values(paper));
    function buildMatrix(baseIDs) {
        const rows = new Set();
        const columns = new Set();
        const cells = new Map();
        const rowTotals = new Map();
        const columnTotals = new Map();
        const represented = new Set();
        state.papers.forEach((paper) => {
            const id = String(paper.paper_id);
            if (!baseIDs.has(id))
                return;
            const rowValues = axisValues(paper, matrixRows);
            const columnValues = axisValues(paper, matrixColumns);
            if (!rowValues.length || !columnValues.length)
                return;
            represented.add(id);
            rowValues.forEach((row) => {
                rows.add(row);
                if (!rowTotals.has(row))
                    rowTotals.set(row, new Set());
                rowTotals.get(row).add(id);
                columnValues.forEach((column) => {
                    columns.add(column);
                    if (!columnTotals.has(column))
                        columnTotals.set(column, new Set());
                    columnTotals.get(column).add(id);
                    const key = matrixKey(row, column);
                    if (!cells.has(key))
                        cells.set(key, new Set());
                    cells.get(key).add(id);
                });
            });
        });
        return {
            rows: [...rows].sort((a, b) => a.localeCompare(b)),
            columns: [...columns].sort((a, b) => a.localeCompare(b)),
            cells, rowTotals, columnTotals, represented,
        };
    }
    function scopeLabel() {
        if (focus)
            return focus.label;
        if (appliedFilters.islands.length)
            return appliedFilters.islands
                .map((id) => geoDisplayName(id, state.geoUnitById.get(id)?.geo_unit_name)).join(" + ");
        return "All islands";
    }
    function syncScopeControl() {
        const select = $("[data-matrix-scope]");
        const value = focus ? `${focus.type}:${focus.id}`
            : appliedFilters.islands.length === 1 ? `geo:${appliedFilters.islands[0]}`
                : appliedFilters.islands.length > 1 ? "sidebar" : "";
        select.querySelector('[value="sidebar"]')?.remove();
        if (value === "sidebar")
            select.add(new Option(scopeLabel(), "sidebar"));
        select.value = value;
    }
    function renderMatrix(baseIDs) {
        matrixView = buildMatrix(baseIDs);
        const largestCell = Math.max(1, ...Array.from(matrixView.cells.values(), (ids) => ids.size));
        const matrixTone = (count) => {
            const stops = evidenceOnly ? [[255, 239, 166], [254, 196, 79], [244, 119, 45], [190, 38, 35]] : [[249, 233, 186], [238, 199, 105], [204, 137, 48], [123, 70, 30]];
            const position = largestCell === 1 ? 0 : (count - 1) / (largestCell - 1) * (stops.length - 1);
            const start = Math.min(stops.length - 2, Math.floor(position));
            const fraction = position - start;
            const rgb = stops[start].map((value, index) => Math.round(value + (stops[start + 1][index] - value) * fraction));
            const luminance = (color) => color.map((value) => {
                const channel = value / 255;
                return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
            }).reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
            const fillLightness = luminance(rgb);
            const darkInk = luminance([9, 7, 5]);
            const lightInk = luminance([255, 249, 235]);
            const darkContrast = (fillLightness + 0.05) / (darkInk + 0.05);
            const lightContrast = (lightInk + 0.05) / (fillLightness + 0.05);
            return `--matrix-fill:rgb(${rgb.join(",")});--matrix-ink:${lightContrast > darkContrast ? "#fff9eb" : "#090705"}`;
        };
        syncScopeControl();
        $("[data-matrix-summary]").textContent = evidenceOnly ? `${scopeLabel()} · ${baseIDs.size} papers · ${matrixView.represented.size} represented in this view` : `${scopeLabel()} · ${baseIDs.size} papers after current filters · ${matrixView.represented.size} with both selected attributes`;
        const columns = matrixView.columns;
        const rows = matrixView.rows;
        const header = columns.map((column, index) => `<th scope="col" title="${escapeHTML(column)}" style="z-index:${columns.length - index + 4}"><span>${escapeHTML(column)}</span></th>`).join("");
        const totals = columns.map((column) => `<td class="hx-matrix-total">${matrixView.columnTotals.get(column).size}</td>`).join("");
        const body = rows.map((row, rowIndex) => {
            const cells = columns.map((column, columnIndex) => {
                const count = matrixView.cells.get(matrixKey(row, column))?.size || 0;
                if (!count)
                    return "<td></td>";
                const selected = matrixCell?.row === row && matrixCell?.column === column;
                return `<td><button type="button" class="hx-matrix-circle${selected ? " is-selected" : ""}" style="${matrixTone(count)}" data-matrix-cell="${rowIndex}:${columnIndex}" aria-label="${escapeHTML(`${row} × ${column}: ${count} paper${count === 1 ? "" : "s"}`)}" aria-pressed="${selected}">${count}</button></td>`;
            }).join("");
            return `<tr><th scope="row">${escapeHTML(row)}</th>${cells}<td class="hx-matrix-total">${matrixView.rowTotals.get(row).size}</td></tr>`;
        }).join("");
        $("[data-matrix-grid]").innerHTML = rows.length && columns.length
            ? `<table class="hx-matrix"><thead><tr><th scope="col">${escapeHTML(MATRIX_AXES[matrixRows].label)} / ${escapeHTML(MATRIX_AXES[matrixColumns].label)}</th>${header}<th scope="col">Total</th></tr></thead><tbody>${body}</tbody><tfoot><tr><th scope="row">Unique papers</th>${totals}<td class="hx-matrix-total">${matrixView.represented.size}</td></tr></tfoot></table>`
            : '<p class="hx-matrix-empty">No papers have both selected attributes under these filters.</p>';
    }
    function islandStyle(selected = false) {
        if (!evidenceOnly && document.documentElement.dataset.mapTheme === 'light')
            return { color: selected ? '#287fae' : '#8c9eab', weight: selected ? 2.5 : 1, fillColor: selected ? '#d5e8f4' : '#fafbfc', fillOpacity: 1 };
        return {
            color: selected ? "#b9f5ff" : "#46d8ff",
            weight: selected ? 5.5 : 3.5,
            fillColor: selected ? "#27c8e8" : "#0d8aa8",
            fillOpacity: selected ? 0.32 : 0.06,
            className: selected ? "hx-island-selected" : "",
        };
    }
    function areaStyle(selected = false) {
        if (!evidenceOnly && document.documentElement.dataset.mapTheme === 'light')
            return { color: '#397ca3', weight: selected ? 2.5 : 1.5, fillColor: '#74add0', fillOpacity: selected ? .5 : .25 };
        return {
            color: selected ? "#d4faff" : "#38d6e8",
            weight: selected ? 3 : 1.8,
            fillColor: selected ? "#39d7ef" : "#087e9b",
            fillOpacity: selected ? 0.42 : 0.24,
        };
    }
    function regionStyle(selected = false) {
        if (!evidenceOnly && document.documentElement.dataset.mapTheme === 'light')
            return { color: '#547f9b', weight: selected ? 2.5 : 1.5, fillColor: '#9cb8cc', fillOpacity: selected ? .35 : .15, dashArray: '6 4' };
        return {
            color: selected ? "#b9f5ff" : "#5bdcf5",
            weight: selected ? 5 : 1.8,
            fillColor: selected ? "#27c8e8" : "#087e9b",
            fillOpacity: selected ? 0.3 : 0.1,
            dashArray: "6 4",
            className: selected ? "hx-island-selected" : "",
        };
    }
    function clearSidebarIslands() {
        appliedFilters.islands = [];
        $("[data-filter-islands]").querySelectorAll("[data-island-option]").forEach((button) => {
            const active = !button.dataset.islandOption;
            button.classList.toggle("is-active", active);
            button.setAttribute("aria-pressed", String(active));
        });
    }
    function selectGeography(type, id, label, layer) {
        mapActivated = true;
        if (appliedFilters.islands.length)
            clearSidebarIslands();
        focus = { type, id, label };
        matrixCell = null;
        if (layer?.getBounds) {
            const bounds = layer.getBounds();
            if (bounds.isValid())
                map.fitBounds(bounds, { padding: [45, 45], maxZoom: 10 });
        }
        render();
        showPanel("results");
        $(".hx-case-panel").scrollTo({ top: 0, behavior: "smooth" });
    }
    function drawIslandFeature(feature, geoID) {
        const label = geoDisplayName(geoID, state.geoUnitById.get(geoID)?.geo_unit_name);
        const isSelected = () => appliedFilters.islands.includes(geoID) || (focus?.type === "geo" && focus.id === geoID);
        const layer = L.geoJSON(feature, {
            pane: "caseIslands",
            bubblingMouseEvents: false,
            style: islandStyle(isSelected()),
        });
        layer.bindTooltip(label);
        layer.on("click", (event) => {
            L.DomEvent.stopPropagation(event.originalEvent);
            selectGeography("geo", geoID, label, layer);
            selectRainfallLocation({ lat: event.latlng.lat, lng: event.latlng.lng, label });
        });
        layer.on("mouseover", () => layer.setStyle(islandStyle(true)));
        layer.on("mouseout", () => layer.setStyle(islandStyle(isSelected())));
        layer.addTo(islandGroup);
    }
    // Hover style for areas: unmistakable highlight so users see it's interactive.
    function areaHoverStyle() {
        return {
            color: "#d9fbff",
            weight: 4,
            fillColor: "#41dff5",
            fillOpacity: 0.46,
        };
    }
    function drawAreaFeature(feature, newAreaID, areaName) {
        const layer = L.geoJSON(feature, {
            pane: "caseAreas",
            bubblingMouseEvents: false,
            style: areaStyle(focus?.type === "area" && focus.id === newAreaID),
        });
        layer.bindTooltip(areaName);
        layer.on("click", (event) => {
            L.DomEvent.stopPropagation(event.originalEvent);
            selectGeography("area", newAreaID, areaName, layer);
            selectRainfallLocation({ lat: event.latlng.lat, lng: event.latlng.lng, label: areaName });
        });
        layer.on("mouseover", () => {
            layer.setStyle(areaHoverStyle());
            layer.bringToFront();
        });
        layer.on("mouseout", () => layer.setStyle(areaStyle(focus?.type === "area" && focus.id === newAreaID)));
        layer.addTo(areaGroup);
    }
    function drawRegionFeature(feature, geoID) {
        const label = geoDisplayName(geoID, state.geoUnitById.get(geoID)?.geo_unit_name);
        const isSelected = () => appliedFilters.islands.includes(geoID) || (focus?.type === "geo" && focus.id === geoID);
        const layer = L.geoJSON(feature, {
            pane: "caseRegions",
            bubblingMouseEvents: false,
            style: regionStyle(isSelected()),
        });
        layer.bindTooltip(label);
        layer.on("click", (event) => {
            L.DomEvent.stopPropagation(event.originalEvent);
            selectGeography("geo", geoID, label, layer);
            selectRainfallLocation({ lat: event.latlng.lat, lng: event.latlng.lng, label });
        });
        layer.on("mouseover", () => layer.setStyle(regionStyle(true)));
        layer.on("mouseout", () => layer.setStyle(regionStyle(isSelected())));
        layer.addTo(regionGroup);
    }
    function drawRow(row, drawn) {
        if (row.geo_unit_id)
            drawGeoUnit(row.geo_unit_id, drawn);
        if (row.area_id && state.areaGeomsByNewId.has(row.area_id)) {
            const areaKey = `area:${row.area_id}`;
            if (!drawn.has(areaKey)) {
                drawn.add(areaKey);
                state.areaGeomsByNewId.get(row.area_id).forEach((feature) => {
                    drawAreaFeature(feature, row.area_id, row.area_name || row.area_id);
                });
            }
        }
    }
    // Sampling points are drawn in a second pass, grouped by coordinate so
    // shared locations get one marker with a popup listing every paper there.
    function drawPoint(lat, lng, items) {
        const first = items[0].row;
        const coordinatePrecisions = items.map(({ row }) => String(row.coordinate_precision || ""));
        const schematic = coordinatePrecisions.some((precision) => precision.includes("Schematic"));
        const precise = coordinatePrecisions.every((precision) => /^Paper-reported (study|field-site|site) coordinate$/.test(precision));
        const marker = L.circleMarker([lat, lng], schematic
            ? { pane: "caseSites", radius: 5, color: "#f0bc60", weight: 2, dashArray: "3 2", fillColor: "#fff", fillOpacity: 0.9 }
            : { pane: "caseSites", radius: 4, color: "#fff", weight: 1.5, fillColor: "#f0bc60", fillOpacity: 0.95 });
        const tipLabel = first.site_name || first.area_name || geoDisplayName(first.geo_unit_id, first.geo_unit_name);
        if (tipLabel)
            marker.bindTooltip(schematic ? `${tipLabel} (schematic)` : tipLabel);
        const paperRows = items.map(({ paper }) => `<li>${escapeHTML(paper.Title || "Untitled")} <span>(${escapeHTML(paper.Year || "n.d.")})</span></li>`).join("");
        marker.bindPopup(`
      <div class="hx-point-popup">
        <strong>${escapeHTML(tipLabel || "Study site")}</strong>
        <p class="hx-point-coords">${lat.toFixed(5)}, ${lng.toFixed(5)}${schematic ? " · schematic placement" : ""}</p>
        <ul>${paperRows}</ul>
      </div>`);
        marker.on("click", (event) => {
            L.DomEvent.stopPropagation(event.originalEvent);
            selectRainfallLocation({
                lat,
                lng,
                label: tipLabel || undefined,
                source: "study-site",
                approximate: !precise,
            });
        });
        marker.addTo(siteGroup);
    }
    function drawGeoUnit(geoID, drawn) {
        const unit = state.geoUnitById.get(geoID);
        if (!unit)
            return;
        if (unit.geo_unit_type === "island") {
            if (drawn.has(`geo:${geoID}`))
                return;
            drawn.add(`geo:${geoID}`);
            const feature = state.islandFeatureByGeo.get(geoID);
            if (feature)
                drawIslandFeature(feature, geoID);
        }
        else if (unit.geo_unit_type === "island_group") {
            (state.membersByGroup.get(geoID) || []).forEach((memberID) => {
                if (drawn.has(`geo:${memberID}`))
                    return;
                drawn.add(`geo:${memberID}`);
                const feature = state.islandFeatureByGeo.get(memberID);
                if (feature)
                    drawIslandFeature(feature, memberID);
            });
        }
        else if (unit.geo_unit_type === "region") {
            if (drawn.has(`geo:${geoID}`))
                return;
            drawn.add(`geo:${geoID}`);
            const feature = state.regionFeatureByGeo.get(geoID);
            if (feature)
                drawRegionFeature(feature, geoID);
        }
    }
    function renderMap(filteredIDs) {
        islandGroup.clearLayers();
        areaGroup.clearLayers();
        regionGroup.clearLayers();
        siteGroup.clearLayers();
        const drawn = new Set();
        // Keep explicitly filtered islands visible and highlighted, including
        // combinations that currently return no papers.
        appliedFilters.islands.forEach((geoID) => {
            const unit = state.geoUnitById.get(geoID);
            if (unit?.geo_unit_type === "region") {
                const feature = state.regionFeatureByGeo.get(geoID);
                if (!feature)
                    return;
                drawn.add(`geo:${geoID}`);
                drawRegionFeature(feature, geoID);
            }
            else {
                const feature = state.islandFeatureByGeo.get(geoID);
                if (!feature)
                    return;
                drawn.add(`geo:${geoID}`);
                drawIslandFeature(feature, geoID);
            }
        });
        // When islands are filtered, only draw rows matching the filter — not
        // other rows of the same paper (e.g. paper 22's "All islands" row
        // should not light up Kauaʻi when filtering by Northwestern Region).
        const rowMatchesIslandFilter = (row) => {
            if (!appliedFilters.islands.length)
                return true;
            const covers = new Set();
            if (row.geo_unit_id) {
                covers.add(row.geo_unit_id);
                (state.membersByGroup.get(row.geo_unit_id) || []).forEach((m) => covers.add(m));
            }
            return appliedFilters.islands.some((id) => covers.has(id));
        };
        state.papers.forEach((paper) => {
            const pid = String(paper.paper_id);
            if (!filteredIDs.has(pid))
                return;
            (state.rowsByPaper.get(pid) || []).forEach((row) => {
                if (rowMatchesIslandFilter(row))
                    drawRow(row, drawn);
            });
        });
        // Second pass: sampling points, grouped by coordinate so shared
        // locations get one marker whose popup lists every paper there.
        const pointsByKey = new Map();
        state.papers.forEach((paper) => {
            const pid = String(paper.paper_id);
            if (!filteredIDs.has(pid))
                return;
            (state.rowsByPaper.get(pid) || []).forEach((row) => {
                if (!rowMatchesIslandFilter(row))
                    return;
                const lat = parseFloat(String(row.latitude ?? ""));
                const lng = parseFloat(String(row.longitude ?? ""));
                if (!Number.isFinite(lat) || !Number.isFinite(lng))
                    return;
                const key = `${lat},${lng}`;
                if (!pointsByKey.has(key))
                    pointsByKey.set(key, { lat, lng, items: [] });
                pointsByKey.get(key).items.push({ row, paper });
            });
        });
        pointsByKey.forEach(({ lat, lng, items }) => drawPoint(lat, lng, items));
    }
    function renderInitialMap() {
        islandGroup.clearLayers();
        areaGroup.clearLayers();
        regionGroup.clearLayers();
        siteGroup.clearLayers();
        ISLAND_FILTER_ORDER.forEach((geoID) => {
            const feature = state.islandFeatureByGeo.get(geoID);
            if (feature)
                drawIslandFeature(feature, geoID);
        });
    }
    function paperCard(paper) {
        const pid = String(paper.paper_id);
        const rows = state.rowsByPaper.get(pid) || [];
        const placeLabels = unique(rows.map((row) => geoDisplayName(row.geo_unit_id, row.geo_unit_name)));
        const areaLabels = unique(rows.map((row) => row.area_name));
        const siteLabels = unique(rows.map((row) => row.site_name));
        const nullAreas = unique(rows
            .filter((row) => row.area_id && !state.areaGeomsByNewId.has(row.area_id))
            .map((row) => row.area_name || row.area_id));
        const schematic = rows.some((row) => String(row.coordinate_precision || "").includes("Schematic"));
        const identifier = String(paper["Paper ID / DOI"] || "").trim();
        const identifierMarkup = identifier
            ? identifier.startsWith("10.")
                ? `<a href="https://doi.org/${encodeURIComponent(identifier)}" target="_blank" rel="noopener">${escapeHTML(identifier)}</a>`
                : escapeHTML(identifier)
            : "";
        return `
      <article class="hx-paper-card">
        <p class="hx-paper-meta">${escapeHTML(paper.Year || "Year unavailable")}${identifierMarkup ? ` · ${identifierMarkup}` : ""}</p>
        <h4>${escapeHTML(paper.Title || "Untitled paper")}</h4>
        <dl>
          <dt>NbS Type</dt><dd>${escapeHTML(interventionTypes(paper).join("; ") || "Unclassified")}</dd>
          <dt>Original NbS Type</dt><dd>${escapeHTML(paper["NbS Type"] || "—")}</dd>
          <dt>Ecosystem Type</dt><dd>${escapeHTML(ecosystemTypes(paper).join("; ") || "—")}</dd>
          <dt>Original Ecosystem</dt><dd>${escapeHTML(paper.Ecosystem || "—")}</dd>
          <dt>Place</dt><dd>${escapeHTML(placeLabels.join("; ") || "Not specified")}</dd>
          ${areaLabels.length ? `<dt>Area</dt><dd>${escapeHTML(areaLabels.join("; "))}${nullAreas.length ? ' <span class="hx-no-geometry">No area polygon</span>' : ""}</dd>` : ""}
          ${siteLabels.length ? `<dt>Study site</dt><dd>${escapeHTML(siteLabels.join("; "))}${schematic ? ' <span class="hx-no-geometry">Schematic placement</span>' : ""}</dd>` : ""}
        </dl>
      </article>`;
    }
    function downloadCSV(papers) {
        const columns = [
            "paper_id", "title", "year", "doi_or_id", "nbs_type", "ecosystem",
            "geo_unit_id", "place", "area_id", "area", "site_id", "study_site",
            "latitude", "longitude",
        ];
        const csvValue = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
        const rows = papers.map((paper) => {
            const locations = state.rowsByPaper.get(String(paper.paper_id)) || [];
            const joined = (field) => unique(locations.map((row) => row[field])).join("; ");
            return {
                paper_id: paper.paper_id,
                title: paper.Title,
                year: paper.Year,
                doi_or_id: paper["Paper ID / DOI"],
                nbs_type: paper["NbS Type"],
                ecosystem: paper.Ecosystem,
                geo_unit_id: joined("geo_unit_id"),
                place: joined("geo_unit_name"),
                area_id: joined("area_id"),
                area: joined("area_name"),
                site_id: joined("site_id"),
                study_site: joined("site_name"),
                latitude: joined("latitude"),
                longitude: joined("longitude"),
            };
        });
        const csv = [columns.join(","), ...rows.map((row) => columns.map((key) => csvValue(row[key])).join(","))].join("\r\n");
        const url = URL.createObjectURL(new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }));
        const link = document.createElement("a");
        link.href = url;
        link.download = "nbs-case-studies.csv";
        document.body.append(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }
    function renderResults(shownIDs) {
        const papers = state.papers.filter((paper) => shownIDs.has(String(paper.paper_id)));
        const selection = $("[data-selection]");
        selection.innerHTML = matrixCell
            ? `<p class="hx-eyebrow">SELECTED MATRIX CELL</p><h3>${escapeHTML(matrixCell.row)} × ${escapeHTML(matrixCell.column)}</h3><p>${papers.length} matching paper${papers.length === 1 ? "" : "s"} · ${escapeHTML(scopeLabel())}</p><button type="button" data-clear-matrix-cell>Clear matrix cell</button><button type="button" class="hx-download-csv" data-download-csv>Download CSV</button>`
            : focus
                ? `<p class="hx-eyebrow">SELECTED ${focus.type.toUpperCase()}</p><h3>${escapeHTML(focus.label)}</h3><p>${papers.length} related paper${papers.length === 1 ? "" : "s"} under the current filters.</p><button type="button" data-clear-selection>Show all filtered papers</button><button type="button" class="hx-download-csv" data-download-csv>Download CSV</button>`
                : `<p class="hx-eyebrow">MAP &amp; RESULTS</p><h3>All matching case studies</h3><p>Click an island, area or region polygon to focus these results. Papers without mappable geometry remain listed below.</p><button type="button" class="hx-download-csv" data-download-csv>Download CSV</button>`;
        selection.querySelector("[data-clear-selection]")?.addEventListener("click", () => {
            focus = null;
            render();
        });
        selection.querySelector("[data-clear-matrix-cell]")?.addEventListener("click", () => {
            matrixCell = null;
            render();
        });
        selection.querySelector("[data-download-csv]")?.addEventListener("click", () => downloadCSV(papers));
        if (evidenceOnly)
            root.querySelector('.hx-case-results-head h3').textContent = 'Matching papers';
        $("[data-result-count]").textContent = `${papers.length} of ${state.papers.length} papers`;
        $("[data-paper-results]").innerHTML = papers.length
            ? papers.map(paperCard).join("")
            : '<p class="hx-empty">No papers match this map selection and filter combination.</p>';
    }
    function render() {
        if (!state || mapMode !== "nbs")
            return;
        const filteredIDs = filteredPaperIds();
        const baseIDs = focusPaperIds(filteredIDs);
        renderMatrix(baseIDs);
        const mappedIDs = matrixCell
            ? matrixView.cells.get(matrixKey(matrixCell.row, matrixCell.column)) || new Set()
            : baseIDs;
        const hasActiveFilters = [
            appliedFilters.islands.length,
            appliedFilters.nbs.length,
            appliedFilters.ecosystems.length,
        ].some(Boolean);
        const showResearchLayers = mapActivated || Boolean(focus) || Boolean(matrixCell) || hasActiveFilters;
        if (!evidenceOnly) {
            if (showResearchLayers)
                renderMap(mappedIDs);
            else
                renderInitialMap();
        }
        renderResults(mappedIDs);
        if (evidenceOnly) {
            root.querySelector('.hx-case-panel').hidden = !matrixCell;
            if (matrixCell)
                root.querySelector('[data-panel="results"]').hidden = false;
        }
        const selected = mappedIDs;
        const islandLabel = appliedFilters.islands
            .map((islandID) => geoDisplayName(islandID, state.geoUnitById.get(islandID)?.geo_unit_name))
            .join(" + ");
        const filters = [
            islandLabel,
            appliedFilters.nbs.join(" + "),
            appliedFilters.ecosystems.join(" + "),
        ].filter(Boolean);
        $(`[data-map-summary]`).innerHTML = showResearchLayers
            ? `<strong>${selected.size}</strong> paper${selected.size === 1 ? "" : "s"}${matrixCell ? ` · ${escapeHTML(matrixCell.row)} × ${escapeHTML(matrixCell.column)}` : focus ? ` in ${escapeHTML(focus.label)}` : ""}${filters.length ? ` · ${escapeHTML(filters.join(" · "))}` : ""}`
            : `<strong>8</strong> main Hawaiian islands · select a place or filter to explore`;
    }
    map.on("click", (event) => {
        if (mapMode !== "nbs") {
            if ((mapMode === "rainfall" && rainfallReady()) ||
                (mapMode === "temperature" && temperatureReady())) {
                const selectedMode = mapMode;
                const selectedMonth = climateMapState[selectedMode].date;
                climateQuery.getRainfallAt(event.latlng.lat, event.latlng.lng).then((result) => {
                    if (mapMode !== selectedMode || climateMapState[selectedMode].date !== selectedMonth ||
                        !(selectedMode === "rainfall" ? rainfallReady() : temperatureReady()))
                        return;
                    const value = result.status === "ok"
                        ? `${(result.value - (("metadata" in result ? result.metadata : undefined)?.valueOffset || 0)).toFixed(1)} ${selectedMode === "rainfall" ? "mm/month" : "°C"}`
                        : result.status === "error" ? "Climate lookup unavailable" : "No data at this location";
                    $("[data-climate-source]").textContent = `${value} · ${formatRainfallPeriod(("metadata" in result ? result.metadata : undefined)?.period || selectedMonth)} · ${("metadata" in result ? result.metadata : undefined)?.source || "HCDP"} · ${event.latlng.lat.toFixed(4)}, ${event.latlng.lng.toFixed(4)}. The selected range controls visibility; this query reports the underlying value.`;
                });
            }
            return;
        }
        if (focus || matrixCell) {
            focus = null;
            matrixCell = null;
            render();
        }
        selectRainfallLocation({
            lat: event.latlng.lat,
            lng: event.latlng.lng,
            source: "map",
        });
    });
    Promise.all(Object.values(dataURLs).map((url) => fetch(url).then((response) => {
        if (!response.ok)
            throw new Error(`Unable to load ${url.pathname}`);
        return response.json();
    })))
        .then((payloads) => {
        const [coast, areas, region, areaIdMap, papers, locations, paperLocations, geoUnits, members] = payloads;
        const geoUnitById = new Map(geoUnits.map((u) => [u.geo_unit_id, u]));
        const membersByGroup = new Map();
        members.forEach((m) => {
            if (!membersByGroup.has(m.geo_unit_id))
                membersByGroup.set(m.geo_unit_id, []);
            membersByGroup.get(m.geo_unit_id).push(m.member_geo_unit_id);
        });
        const islandFeatureByGeo = new Map();
        coast.features.forEach((feature) => {
            if (Number(feature.properties.water) !== 0)
                return;
            const geoID = ISLE_TO_GEO[feature.properties.isle];
            if (!geoID)
                return;
            if (!islandFeatureByGeo.has(geoID)) {
                islandFeatureByGeo.set(geoID, { type: "FeatureCollection", features: [] });
            }
            islandFeatureByGeo.get(geoID).features.push(feature);
        });
        const areaGeomsByNewId = new Map();
        areas.features.forEach((feature) => {
            if (!feature.geometry)
                return;
            const targets = areaIdMap[feature.properties.area_id] || [];
            targets.forEach(({ new_area_id }) => {
                if (!areaGeomsByNewId.has(new_area_id))
                    areaGeomsByNewId.set(new_area_id, []);
                areaGeomsByNewId.get(new_area_id).push(feature);
            });
        });
        const regionFeatureByGeo = new Map();
        (region.features || []).forEach((feature) => {
            const geoID = feature.properties.geo_unit_id;
            if (geoID && feature.geometry)
                regionFeatureByGeo.set(geoID, feature);
        });
        const locationKey = (row) => [row.paper_id, row.geo_unit_id, row.area_id, row.site_id].map(String).join("|");
        const locationByKey = new Map(locations.map((row) => [locationKey(row), row]));
        const joinedLocations = paperLocations.map((link) => {
            const location = locationByKey.get(locationKey(link));
            const unit = geoUnitById.get(link.geo_unit_id);
            return {
                ...location,
                ...link,
                geo_unit_name: location?.geo_unit_name || unit?.geo_unit_name || "",
                geo_unit_type: location?.geo_unit_type || unit?.geo_unit_type || "",
            };
        });
        const rowsByPaper = new Map();
        joinedLocations.forEach((row) => {
            const pid = String(row.paper_id);
            if (!rowsByPaper.has(pid))
                rowsByPaper.set(pid, []);
            rowsByPaper.get(pid).push(row);
        });
        const areaNameById = new Map();
        joinedLocations.forEach((row) => {
            if (row.area_id && areaGeomsByNewId.has(row.area_id) && !areaNameById.has(row.area_id)) {
                areaNameById.set(row.area_id, row.area_name || row.area_id);
            }
        });
        const coversByPaper = new Map();
        rowsByPaper.forEach((rows, pid) => {
            const covers = new Set();
            rows.forEach((row) => {
                if (row.geo_unit_id) {
                    covers.add(row.geo_unit_id);
                    (membersByGroup.get(row.geo_unit_id) || []).forEach((m) => covers.add(m));
                }
            });
            coversByPaper.set(pid, covers);
        });
        state = {
            papers,
            rowsByPaper,
            coversByPaper,
            geoUnitById,
            membersByGroup,
            islandFeatureByGeo,
            areaGeomsByNewId,
            areaNameById,
            regionFeatureByGeo,
        };
        $("[data-total-papers]").textContent = String(papers.length);
        $("[data-case-climate-coverage]").textContent = `${papers.length} papers available without climate conditions · 0 climate-matchable · ${papers.length} without verified climate matches.`;
        const scopeSelect = $("[data-matrix-scope]");
        scopeSelect.add(new Option("All islands", ""));
        ISLAND_FILTER_ORDER.filter((id) => geoUnitById.has(id)).forEach((id) => scopeSelect.add(new Option(geoDisplayName(id, geoUnitById.get(id).geo_unit_name), `geo:${id}`)));
        [...regionFeatureByGeo.keys()].filter((id) => !ISLAND_FILTER_ORDER.includes(id)).forEach((id) => scopeSelect.add(new Option(geoDisplayName(id, geoUnitById.get(id)?.geo_unit_name), `geo:${id}`)));
        [...areaNameById].sort((a, b) => a[1].localeCompare(b[1])).forEach(([id, name]) => scopeSelect.add(new Option(`Area · ${name}`, `area:${id}`)));
        scopeSelect.addEventListener("change", () => {
            clearSidebarIslands();
            matrixCell = null;
            if (!scopeSelect.value || scopeSelect.value === "sidebar") {
                focus = null;
                mapActivated = true;
                fitMainHawaiianIslands();
                render();
                return;
            }
            const [type, id] = scopeSelect.value.split(":");
            const feature = type === "area" ? areaGeomsByNewId.get(id)
                : regionFeatureByGeo.get(id) || islandFeatureByGeo.get(id);
            const label = type === "area" ? areaNameById.get(id)
                : geoDisplayName(id, geoUnitById.get(id)?.geo_unit_name);
            const geometry = type === "area" && feature
                ? { type: "FeatureCollection", features: feature } : feature;
            if (label === undefined)
                return;
            if (evidenceOnly) {
                focus = { type, id, label };
                render();
            }
            else
                selectGeography(type, id, label, geometry ? L.geoJSON(geometry) : null);
        });
        for (const [key, axis] of Object.entries(MATRIX_AXES)) {
            $("[data-matrix-rows]").add(new Option(axis.label, key));
            $("[data-matrix-columns]").add(new Option(axis.label, key));
        }
        $("[data-matrix-rows]").value = matrixRows;
        $("[data-matrix-columns]").value = matrixColumns;
        ["rows", "columns"].forEach((side) => {
            $(`[data-matrix-${side}]`).addEventListener("change", (event) => {
                if (side === "rows")
                    matrixRows = event.target.value;
                else
                    matrixColumns = event.target.value;
                if (matrixRows === matrixColumns) {
                    const other = Object.keys(MATRIX_AXES).find((key) => key !== event.target.value);
                    if (side === "rows")
                        matrixColumns = other;
                    else
                        matrixRows = other;
                    $("[data-matrix-rows]").value = matrixRows;
                    $("[data-matrix-columns]").value = matrixColumns;
                }
                matrixCell = null;
                render();
            });
        });
        $("[data-matrix-grid]").addEventListener("click", (event) => {
            const button = event.target?.closest("[data-matrix-cell]");
            if (!button)
                return;
            const [rowIndex, columnIndex] = button.dataset.matrixCell.split(":").map(Number);
            matrixCell = { row: matrixView.rows[rowIndex], column: matrixView.columns[columnIndex] };
            render();
            showPanel("results");
        });
        const islandOptions = $("[data-filter-islands]");
        ISLAND_FILTER_ORDER.filter((geoID) => geoUnitById.has(geoID)).forEach((geoID) => {
            islandOptions.insertAdjacentHTML("beforeend", `<button type="button" data-island-option="${escapeHTML(geoID)}" aria-pressed="false">${escapeHTML(geoDisplayName(geoID, geoUnitById.get(geoID).geo_unit_name))}</button>`);
        });
        const nbsOptions = $("[data-filter-nbs]");
        OXFORD_NBS_TYPES.forEach((value) => {
            nbsOptions.insertAdjacentHTML("beforeend", `<button type="button" data-nbs-option="${escapeHTML(value)}" aria-pressed="false">${escapeHTML(value)}</button>`);
        });
        const ecosystemOptions = $("[data-filter-ecosystem]");
        unique(papers.flatMap(ecosystemTypes)).sort().forEach((value) => ecosystemOptions.insertAdjacentHTML("beforeend", `<button type="button" data-ecosystem-option="${escapeHTML(value)}" aria-pressed="false">${escapeHTML(value)}</button>`));
        // Topic-directory links use exactly the same values as the explorer filters.
        const directoryQuery = new URLSearchParams(window.location.search);
        if (!evidenceOnly) {
            const validEcosystems = new Set(papers.flatMap(ecosystemTypes));
            appliedFilters = {
                islands: unique(directoryQuery.getAll("island")).filter(value => ISLAND_FILTER_ORDER.includes(value) && geoUnitById.has(value)),
                nbs: unique(directoryQuery.getAll("nbs")).filter(value => OXFORD_NBS_TYPES.includes(value)),
                ecosystems: unique(directoryQuery.getAll("ecosystem")).filter(value => validEcosystems.has(value)),
            };
            [
                [islandOptions, "data-island-option", appliedFilters.islands],
                [nbsOptions, "data-nbs-option", appliedFilters.nbs],
                [ecosystemOptions, "data-ecosystem-option", appliedFilters.ecosystems],
            ].forEach(([container, attribute, values]) => {
                container.querySelectorAll(`[${attribute}]`).forEach(button => {
                    const value = button.getAttribute(attribute);
                    const active = value ? values.includes(value) : !values.length;
                    button.classList.toggle("is-active", active);
                    button.setAttribute("aria-pressed", String(active));
                });
            });
        }
        islandOptions.addEventListener("click", (event) => {
            const button = event.target?.closest("[data-island-option]");
            if (!button)
                return;
            const allButton = islandOptions.querySelector('[data-island-option=""]');
            if (!button.dataset.islandOption) {
                islandOptions.querySelectorAll("[data-island-option]").forEach((option) => {
                    const active = option === allButton;
                    option.classList.toggle("is-active", active);
                    option.setAttribute("aria-pressed", String(active));
                });
            }
            else {
                button.classList.toggle("is-active");
                button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
                const hasSelectedIsland = Boolean(islandOptions.querySelector('[data-island-option]:not([data-island-option=""]).is-active'));
                allButton.classList.toggle("is-active", !hasSelectedIsland);
                allButton.setAttribute("aria-pressed", String(!hasSelectedIsland));
            }
            $("[data-apply-filters]").classList.add("is-pending");
        });
        nbsOptions.addEventListener("click", (event) => {
            const button = event.target?.closest("[data-nbs-option]");
            if (!button)
                return;
            const allButton = nbsOptions.querySelector('[data-nbs-option=""]');
            if (!button.dataset.nbsOption) {
                nbsOptions.querySelectorAll("[data-nbs-option]").forEach((option) => {
                    const active = option === allButton;
                    option.classList.toggle("is-active", active);
                    option.setAttribute("aria-pressed", String(active));
                });
            }
            else {
                button.classList.toggle("is-active");
                button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
                const hasSelected = Boolean(nbsOptions.querySelector('[data-nbs-option]:not([data-nbs-option=""]).is-active'));
                allButton.classList.toggle("is-active", !hasSelected);
                allButton.setAttribute("aria-pressed", String(!hasSelected));
            }
            $("[data-apply-filters]").classList.add("is-pending");
        });
        ecosystemOptions.addEventListener("click", (event) => {
            const button = event.target?.closest("[data-ecosystem-option]");
            if (!button)
                return;
            const all = ecosystemOptions.querySelector('[data-ecosystem-option=""]');
            if (!button.dataset.ecosystemOption)
                ecosystemOptions.querySelectorAll("[data-ecosystem-option]").forEach((option) => { const active = option === all; option.classList.toggle("is-active", active); option.setAttribute("aria-pressed", String(active)); });
            else {
                button.classList.toggle("is-active");
                button.setAttribute("aria-pressed", String(button.classList.contains("is-active")));
                const any = Boolean(ecosystemOptions.querySelector('[data-ecosystem-option]:not([data-ecosystem-option=""]).is-active'));
                all.classList.toggle("is-active", !any);
                all.setAttribute("aria-pressed", String(!any));
            }
            $("[data-apply-filters]").classList.add("is-pending");
        });
        $("[data-apply-filters]").addEventListener("click", () => {
            const nextFilters = {
                islands: [...islandOptions.querySelectorAll('[data-island-option]:not([data-island-option=""]).is-active')]
                    .map((button) => button.dataset.islandOption),
                nbs: [...nbsOptions.querySelectorAll('[data-nbs-option]:not([data-nbs-option=""]).is-active')]
                    .map((button) => button.dataset.nbsOption),
                ecosystems: [...ecosystemOptions.querySelectorAll('[data-ecosystem-option]:not([data-ecosystem-option=""]).is-active')].map((button) => button.dataset.ecosystemOption),
            };
            const islandChanged = nextFilters.islands.join("|") !== appliedFilters.islands.join("|");
            appliedFilters = nextFilters;
            matrixCell = null;
            // Clicking Apply is an explicit request to show research layers, even
            // when every dropdown is set to its "All" option.
            mapActivated = true;
            if (islandChanged) {
                focus = null;
                root.querySelectorAll(".hx-case-nav nav button").forEach((button) => button.classList.remove("is-active"));
                $("[data-main-islands]").classList.add("is-active");
                fitSelectedIslands(appliedFilters.islands);
            }
            $("[data-apply-filters]").classList.remove("is-pending");
            render();
        });
        $("[data-main-islands]").addEventListener("click", () => {
            if (mapMode !== "nbs" && activeCaseNav === "main") {
                activateMapMode("nbs");
                return;
            }
            activeCaseNav = "main";
            if (mapMode !== "nbs")
                activateMapMode("nbs");
            focus = null;
            matrixCell = null;
            mapActivated = false;
            root.querySelectorAll(".hx-case-nav nav button").forEach((button) => button.classList.remove("is-active"));
            $("[data-main-islands]").classList.add("is-active");
            fitMainHawaiianIslands();
            render();
        });
        climateNavButtons.forEach((button) => {
            button.addEventListener("click", () => {
                const mode = button.dataset.climateNav;
                if (mode === "rainfall" || mode === "temperature")
                    void activateMapMode(mode);
            });
        });
        $("[data-reset]").addEventListener("click", () => {
            root.querySelectorAll(".hx-case-filters select").forEach((select) => {
                select.value = "";
            });
            islandOptions.querySelectorAll("[data-island-option]").forEach((option) => {
                const active = !option.dataset.islandOption;
                option.classList.toggle("is-active", active);
                option.setAttribute("aria-pressed", String(active));
            });
            nbsOptions.querySelectorAll("[data-nbs-option]").forEach((option) => {
                const active = !option.dataset.nbsOption;
                option.classList.toggle("is-active", active);
                option.setAttribute("aria-pressed", String(active));
            });
            ecosystemOptions.querySelectorAll("[data-ecosystem-option]").forEach((option) => { const active = !option.dataset.ecosystemOption; option.classList.toggle("is-active", active); option.setAttribute("aria-pressed", String(active)); });
            appliedFilters = { islands: [], nbs: [], ecosystems: [] };
            matrixCell = null;
            $("[data-apply-filters]").classList.remove("is-pending");
            focus = null;
            mapActivated = false;
            root.querySelectorAll(".hx-case-nav nav button").forEach((button) => button.classList.remove("is-active"));
            $("[data-main-islands]").classList.add("is-active");
            fitMainHawaiianIslands();
            render();
        });
        new ResizeObserver(() => map.invalidateSize({ pan: true, animate: false })).observe($(".hx-stage"));
        const syncCaseTheme = () => {
            if (evidenceOnly)
                return;
            const light = document.documentElement.dataset.mapTheme === 'light';
            if (light)
                map.removeLayer(caseSatellite);
            else if (!map.hasLayer(caseSatellite))
                caseSatellite.addTo(map);
            render();
        };
        document.addEventListener('nbs-map-theme-change', syncCaseTheme);
        syncCaseTheme();
        render();
        if (!evidenceOnly) {
            const requestedView = directoryQuery.get("view");
            if (requestedView === "rainfall" || requestedView === "temperature") {
                root.classList.remove("case-panel-hidden");
                activateMapMode(requestedView);
            }
            else if (Object.values(appliedFilters).some(values => values.length))
                showPanel("results");
        }
        for (const button of climateNavButtons) {
            button.removeAttribute("aria-describedby");
            button.disabled = false;
        }
        // Reframe once the dashboard has reached its final size so the full main
        // island chain is prominent and consistently visible on first load.
        requestAnimationFrame(() => {
            map.invalidateSize({ pan: true, animate: false });
            fitSelectedIslands(appliedFilters.islands, false);
        });
    })
        .catch((caught) => {
        console.error(caught);
        mapSummary.textContent = "Rainfall and temperature maps are unavailable because case-study data could not load.";
        error.hidden = false;
        error.textContent = "Case-study data could not load. Run the site through a local web server and reload.";
        if (evidenceOnly)
            root.querySelector('.hx-case-results-head h3').textContent = 'Matching papers';
        $("[data-result-count]").textContent = "Data unavailable";
    });
})();
