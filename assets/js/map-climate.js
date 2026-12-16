"use strict";
(() => {
    const dataRoot = new URL("../data/", document.currentScript.src);
    const api = window.HCDPRainfall;
    if (!api)
        return;
    const rainfallApi = api;
    const palettes = {
        rainfall: [[248, 250, 252], [179, 221, 235], [68, 166, 196], [34, 96, 151], [252, 187, 89], [188, 56, 50]],
        temperature: [[48, 89, 145], [84, 153, 185], [204, 223, 205], [248, 199, 112], [218, 121, 71], [154, 61, 54]],
    };
    const monthFormat = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
    function monthName(month) {
        return monthFormat.format(new Date(month + "-01T00:00:00Z"));
    }
    function decodeClimateValue(pixels, offset, metadata) {
        const raw = rainfallApi.decodeRGB(pixels[offset], pixels[offset + 1], pixels[offset + 2]);
        return raw === null ? null : raw - (metadata.valueOffset || 0);
    }
    window.attachMapClimate = function (root, map) {
        const panel = root.querySelector('[data-workspace-content="layers"]');
        const section = document.createElement("section");
        section.className = "map-climate";
        section.innerHTML = `
      <label>HCDP climate layer<select data-climate-variable>
        <option value="">Off</option><option value="rainfall">Monthly rainfall</option>
        <option value="temperature">Monthly mean temperature</option>
      </select></label>
      <label hidden data-month-field>Available month<select data-climate-month></select></label>
      <div data-climate-controls hidden>
        <div class="map-climate-range">
          <label>Minimum<input type="number" step="0.1" data-min></label>
          <label>Maximum<input type="number" step="0.1" data-max></label>
        </div>
        <input type="range" step="0.1" aria-label="Minimum climate value" data-slider="min">
        <input type="range" step="0.1" aria-label="Maximum climate value" data-slider="max">
        <div class="map-climate-scale" aria-hidden="true"></div><small data-scale-label></small>
      </div>
      <p role="status" data-status></p>
      <div data-climate-actions hidden><button type="button" data-range-reset>Reset range</button>
      <button type="button" data-download>Download visible cells (CSV)</button></div>`;
        if (!panel)
            return;
        panel.prepend(section);
        const $ = (selector) => section.querySelector(selector);
        const variable = $("[data-climate-variable]");
        const month = $("[data-climate-month]");
        const status = $("[data-status]");
        const pane = map.createPane("hcdpClimate");
        pane.style.zIndex = '470';
        let revision = 0;
        let overlay;
        let raster;
        let popup;
        let archiveBase;
        let localLatest = "";
        let range;
        function clearRaster() {
            overlay?.remove();
            popup?.remove();
            raster = null;
            $("[data-climate-controls]").hidden = true;
            $("[data-climate-actions]").hidden = true;
        }
        function inspect(event) {
            if (!raster)
                return;
            const { metadata, pixels } = raster;
            const { lat, lng } = event.latlng;
            const cell = rainfallApi.coordinateToPixel(lat, lng, metadata);
            const value = cell && decodeClimateValue(pixels, (cell.y * metadata.width + cell.x) * 4, metadata);
            const text = document.createElement("span");
            const valueLabel = value == null ? "No data" : value.toFixed(1) + " " + metadata.unit;
            text.textContent = variable.selectedOptions[0].text + " · " + monthName(metadata.period) + " · " + valueLabel;
            popup = L.popup().setLatLng(event.latlng).setContent(text).openOn(map);
        }
        function paint() {
            if (!raster)
                return;
            const { metadata, pixels } = raster;
            const { min, max } = range;
            const canvas = document.createElement("canvas");
            canvas.width = metadata.width;
            canvas.height = metadata.height;
            const context = canvas.getContext("2d");
            if (!context)
                return;
            const image = context.createImageData(metadata.width, metadata.height);
            const stops = palettes[variable.value];
            let selected = 0;
            for (let offset = 0; offset < pixels.length; offset += 4) {
                const value = decodeClimateValue(pixels, offset, metadata);
                if (value === null || value < min || value > max)
                    continue;
                selected++;
                const scaled = variable.value === "rainfall"
                    ? Math.max(0, Math.min(5, value / 1000 * 5))
                    : Math.max(0, Math.min(5, (value + 5) / 40 * 5));
                const low = Math.min(4, Math.floor(scaled));
                const fraction = scaled - low;
                for (let channel = 0; channel < 3; channel++) {
                    image.data[offset + channel] = Math.round(stops[low][channel] * (1 - fraction) + stops[low + 1][channel] * fraction);
                }
                image.data[offset + 3] = 205;
            }
            context.putImageData(image, 0, 0);
            overlay?.remove();
            overlay = L.imageOverlay(canvas.toDataURL(), metadata.bounds, {
                opacity: 0.9, interactive: true, bubblingMouseEvents: false, pane: "hcdpClimate",
            }).on("click", inspect).addTo(map);
            status.textContent = selected.toLocaleString() + " cells shown · " + metadata.source + " · " + metadata.status + ". Select a location to read its value.";
        }
        async function loadMonth() {
            const id = ++revision;
            clearRaster();
            const key = variable.value;
            const date = month.value;
            status.textContent = "Loading " + monthName(date) + "…";
            try {
                const folder = archiveBase ? rainfallApi.monthFolder(key, date, new URL(date + "/", archiveBase)) : dataRoot;
                const query = rainfallApi.createRainfallQuery({
                    metadataURL: new URL(key + "-metadata.json", folder),
                    rasterURL: new URL(key + "-values.png", folder),
                });
                const result = await query.getRaster();
                if (revision !== id)
                    return;
                const { metadata, pixels } = result;
                if (metadata.period !== date || (key === "temperature" && (metadata.variable !== "monthly mean air temperature" || metadata.unit !== "°C")) || (key === "rainfall" && metadata.unit !== "mm"))
                    throw Error("Unexpected raster metadata");
                let min = Infinity, max = -Infinity;
                for (let i = 0; i < pixels.length; i += 4) {
                    const v = decodeClimateValue(pixels, i, metadata);
                    if (v !== null) {
                        min = Math.min(min, v);
                        max = Math.max(max, v);
                    }
                }
                if (!Number.isFinite(min))
                    throw Error("Raster has no valid cells");
                raster = result;
                range = { min: key === "rainfall" ? 0 : Math.floor(min), max: Math.ceil(max) };
                for (const bound of ["min", "max"]) {
                    for (const field of [$("[data-" + bound + "]"), $(`[data-slider="${bound}"]`)]) {
                        field.min = String(range.min);
                        field.max = String(range.max);
                        field.value = String(range[bound]);
                    }
                }
                const colors = palettes[key].map(rgb => "rgb(" + rgb.join(",") + ")");
                $(".map-climate-scale").style.background = "linear-gradient(to right," + colors.join(",") + ")";
                $("[data-scale-label]").textContent = key === "rainfall" ? "0 to 1,000+ mm/month" : "−5 to 35+ °C";
                $("[data-climate-controls]").hidden = false;
                $("[data-climate-actions]").hidden = false;
                paint();
            }
            catch (error) {
                if (revision !== id)
                    return;
                clearRaster();
                if (archiveBase && date > localLatest && date === month.options[0]?.value) {
                    month.value = localLatest;
                    await loadMonth();
                    if (revision === id + 1)
                        status.textContent = "Newer download unavailable. " + status.textContent;
                    return;
                }
                status.textContent = "This monthly raster could not load.";
                console.warn("HCDP raster unavailable", error);
            }
        }
        async function selectLayer() {
            const id = ++revision;
            clearRaster();
            month.replaceChildren();
            $("[data-month-field]").hidden = true;
            const key = variable.value;
            root.dispatchEvent(new Event("climate-layer-change"));
            const url = new URL(location.href);
            if (key)
                url.searchParams.set("view", key);
            else
                url.searchParams.delete("view");
            history.replaceState(history.state, "", url);
            status.textContent = key ? "Loading available months…" : "";
            if (!key)
                return;
            try {
                let months;
                let base = new URL(key + "-monthly/", dataRoot);
                try {
                    const response = await fetch(new URL(key + "-months.json", dataRoot), { cache: "no-store" });
                    if (!response.ok)
                        throw Error("Archive unavailable");
                    const index = await response.json();
                    if (!Array.isArray(index.months) || !index.months.length || index.months[0] !== index.latest ||
                        !index.months.every(m => /^\d{4}-(0[1-9]|1[0-2])$/.test(m)))
                        throw Error("Invalid archive");
                    months = await rainfallApi.syncMonths(key, index.months);
                    if (revision !== id)
                        return;
                    localLatest = index.latest;
                }
                catch (error) {
                    if (key !== "rainfall")
                        throw error;
                    const res = await fetch(new URL("rainfall-metadata.json", dataRoot));
                    if (!res.ok)
                        throw error;
                    const fallback = await res.json();
                    months = [fallback.period];
                    base = null;
                }
                if (revision !== id)
                    return;
                archiveBase = base;
                month.replaceChildren(...months.map(m => new Option(monthName(m) + (m === months[0] ? " · Latest available" : ""), m)));
                $("[data-month-field]").hidden = false;
                await loadMonth();
            }
            catch (error) {
                if (revision === id)
                    status.textContent = "The climate archive could not load. Select the layer again to retry.";
            }
        }
        function applyRange() {
            const low = $("[data-min]"), high = $("[data-max]");
            if (!low.value || !high.value || !low.reportValidity() || !high.reportValidity())
                return;
            if (low.valueAsNumber > high.valueAsNumber) {
                status.textContent = "Minimum must be less than or equal to maximum.";
                return;
            }
            range = { min: low.valueAsNumber, max: high.valueAsNumber };
            $('[data-slider="min"]').value = String(range.min);
            $('[data-slider="max"]').value = String(range.max);
            paint();
        }
        function downloadClimateCSV() {
            if (!raster)
                return;
            const { metadata, pixels } = raster;
            const selected = range;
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
                    const isRainfall = variable.value === "rainfall";
                    lines.push(`${lat.toFixed(6)},${lng.toFixed(6)},${metadata.period},${isRainfall ? "monthly cumulative rainfall" : "monthly mean air temperature"},${value.toFixed(1)},${isRainfall ? "mm/month" : "°C"},${source},${metadata.status || "unspecified"},${metadata.width},${metadata.height},${((east - west) / metadata.width).toFixed(8)},${((north - south) / metadata.height).toFixed(8)},${west},${south},${east},${north},"encoded 0 means missing; omitted from CSV"`);
                }
            }
            const csv = lines.join("\r\n");
            const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
            const link = document.createElement("a");
            link.href = url;
            link.download = `hcdp-${variable.value}-${metadata.period}-visible-range.csv`;
            document.body.append(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
        variable.addEventListener("change", selectLayer);
        month.addEventListener("change", loadMonth);
        for (const field of section.querySelectorAll('input[type="number"]'))
            field.addEventListener("change", applyRange);
        for (const slider of section.querySelectorAll("[data-slider]")) {
            slider.addEventListener("change", () => {
                const bound = slider.dataset.slider;
                const value = bound === "min" ? Math.min(slider.valueAsNumber, range.max) : Math.max(slider.valueAsNumber, range.min);
                $("[data-" + bound + "]").value = String(value);
                applyRange();
            });
        }
        $("[data-range-reset]").onclick = () => {
            $("[data-min]").value = $("[data-min]").min;
            $("[data-max]").value = $("[data-max]").max;
            applyRange();
        };
        $("[data-download]").onclick = downloadClimateCSV;
        root.querySelector("[data-reset]").addEventListener("click", () => {
            if (variable.value) {
                variable.value = "";
                selectLayer();
            }
        });
        const initialView = new URLSearchParams(location.search).get("view");
        if (initialView && Object.hasOwn(palettes, initialView)) {
            root.showWorkspacePanel?.("layers");
            variable.value = initialView;
            selectLayer();
        }
    };
})();
