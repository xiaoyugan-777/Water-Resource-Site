"use strict";
(() => {
    const dataRoot = new URL("../data/noaa-land-cover/", document.currentScript.src);
    const source = "https://coast.noaa.gov/digitalcoast/data/ccaphighres.html";
    window.attachMapLandCover = function (root, map) {
        const basemap = root.querySelector("[data-basemap]");
        const climate = root.querySelector("[data-climate-variable]");
        const stage = root.querySelector(".hx-stage");
        const tools = document.createElement("div");
        tools.className = "map-cover-tools";
        tools.innerHTML = `<button type="button" data-cover-switch></button>
      <details><summary>Land cover legend</summary>
        <ul></ul><small>Historical land cover · tap land for class and year.</small>
        <a href="${source}" target="_blank" rel="noopener">NOAA C-CAP</a>
      </details><small data-cover-status role="status"></small>`;
        if (!stage || !basemap)
            return () => false;
        stage.append(tools);
        const basemapSelect = basemap;
        const toggle = tools.querySelector("button");
        const legend = tools.querySelector("details");
        const status = tools.querySelector("[data-cover-status]");
        const pane = map.createPane("landCover");
        pane.style.zIndex = '420';
        pane.style.pointerEvents = "none";
        let dataset;
        let request;
        let popup;
        const layers = new Map();
        const active = () => basemapSelect.value === "landcover" && !climate?.value;
        function refresh() {
            const enabled = active();
            tools.hidden = Boolean(climate?.value);
            toggle.textContent = enabled ? "View satellite" : "View land cover";
            legend.hidden = !enabled;
            status.hidden = !enabled;
            if (!enabled)
                popup?.remove();
            const detail = map.getZoom() >= 10;
            const view = map.getBounds();
            for (const sheet of dataset?.sheets || []) {
                const visible = enabled && (sheet.level === "detail") === detail && view.intersects(sheet.bounds);
                if (!visible) {
                    layers.get(sheet)?.remove();
                    layers.delete(sheet);
                }
                else if (!layers.has(sheet)) {
                    const image = L.imageOverlay(new URL(sheet.file, dataRoot).href, sheet.bounds, {
                        pane: "landCover", className: "map-cover-image", alt: "",
                    });
                    image.on("error", () => { status.textContent = "Some land cover could not load."; });
                    layers.set(sheet, image);
                    image.addTo(map);
                }
            }
        }
        let ready = false;
        function sync() {
            if (!ready)
                return;
            refresh();
            if (!active() || dataset || request)
                return;
            status.textContent = "Loading land cover…";
            request = fetch(new URL("index.json", dataRoot)).then(response => {
                if (!response.ok)
                    throw Error("Land cover unavailable");
                return response.json();
            }).then((data) => {
                dataset = data;
                for (const [label, color] of Object.entries(data.legend)) {
                    const row = document.createElement("li");
                    const swatch = document.createElement("i");
                    swatch.style.backgroundColor = color;
                    row.append(swatch, label);
                    legend.querySelector("ul").append(row);
                }
                status.textContent = "";
                refresh();
            }).catch(() => { status.textContent = "Land cover unavailable. Switch views to retry."; })
                .finally(() => { request = null; });
        }
        toggle.onclick = () => {
            basemapSelect.value = active() ? "satellite" : "landcover";
            basemapSelect.dispatchEvent(new Event("change"));
        };
        basemapSelect.addEventListener("change", sync);
        root.addEventListener("climate-layer-change", sync);
        document.addEventListener("nbs-map-theme-change", sync);
        map.on("moveend", sync);
        map.whenReady(() => { ready = true; sync(); });
        // Read the same nearest-neighbor pixel that is displayed in Web Mercator.
        return function inspect(point, placeName, openPlace) {
            if (!active())
                return false;
            let message = dataset ? "No classified land cover here." : "Land cover is loading.";
            for (const [sheet, layer] of layers) {
                const bounds = layer.getBounds();
                if (!bounds.contains(point))
                    continue;
                const image = layer.getElement();
                if (!image?.complete || !image.naturalWidth) {
                    message = "Land cover image unavailable.";
                    continue;
                }
                const nw = map.project(bounds.getNorthWest(), 0), se = map.project(bounds.getSouthEast(), 0);
                const pixel = map.project(point, 0);
                const x = Math.floor((pixel.x - nw.x) / (se.x - nw.x) * image.naturalWidth);
                const y = Math.floor((pixel.y - nw.y) / (se.y - nw.y) * image.naturalHeight);
                const canvas = document.createElement("canvas");
                canvas.width = canvas.height = 1;
                const ctx = canvas.getContext("2d");
                if (!ctx)
                    continue;
                ctx.drawImage(image, x, y, 1, 1, 0, 0, 1, 1);
                const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
                const key = ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
                if (a && dataset?.classes[key]) {
                    message = dataset.classes[key] + " · " + sheet.year + " · NOAA C-CAP";
                    break;
                }
            }
            const content = document.createElement("div");
            content.append(message);
            if (openPlace) {
                const button = document.createElement("button");
                button.type = "button";
                button.textContent = "Explore " + placeName;
                button.onclick = () => { popup?.remove(); openPlace(); };
                content.append(document.createElement("br"), button);
            }
            popup = L.popup().setLatLng(point).setContent(content).openOn(map);
            return true;
        };
    };
})();
