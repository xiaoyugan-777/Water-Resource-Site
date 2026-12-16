"use strict";
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-grid");
const floodMapCanvas = document.querySelector("#flood-map-canvas");
const floodLocation = document.querySelector("[data-flood-location]");
const floodStatus = document.querySelector("[data-flood-status]");
const floodLevel = document.querySelector("[data-flood-level]");
const floodUpdated = document.querySelector("[data-flood-updated]");
const floodSummary = document.querySelector("[data-flood-summary]");
const floodDetailPopulation = document.querySelector("[data-flood-detail-population]");
const floodDetailRent = document.querySelector("[data-flood-detail-rent]");
const floodDetailCaseCount = document.querySelector("[data-flood-detail-case-count]");
const floodPanelFoot = document.querySelector("[data-flood-panel-foot]");
const personaModal = document.querySelector("[data-persona-modal]");
const personaCards = document.querySelectorAll("[data-persona-key]");
const personaCloseButtons = document.querySelectorAll("[data-persona-close]");
const personaConfirmButton = document.querySelector("[data-persona-confirm]");
const personaOpenButtons = document.querySelectorAll("[data-open-persona-modal]");
const exploreToggle = document.querySelector("[data-explore-toggle]");
const primaryMenuNav = document.querySelector(".get-started-primary-nav");
const primaryMenuDetails = document.querySelectorAll(".get-started-primary-item");
try {
    document.documentElement.dataset.landingTheme = window.localStorage.getItem("landingTheme") === "light" ? "light" : "dark";
}
catch (_) {
    document.documentElement.dataset.landingTheme ||= "dark";
}
let landingThemeToggle = document.querySelector("[data-landing-theme-toggle]");
if (!landingThemeToggle) {
    const themeHost = document.querySelector(".header-controls, .island-map-nav nav");
    if (themeHost) {
        landingThemeToggle = document.createElement("button");
        landingThemeToggle.type = "button";
        landingThemeToggle.className = "site-theme-toggle";
        landingThemeToggle.setAttribute("data-landing-theme-toggle", "");
        landingThemeToggle.innerHTML = '<span class="landing-theme-icon" aria-hidden="true"></span><span data-landing-theme-label></span>';
        themeHost.prepend(landingThemeToggle);
    }
}
const exploreMenu = document.querySelector("[data-explore-menu]");
const partnersToggle = document.querySelector("[data-partners-toggle]");
const partnersSubmenu = document.querySelector("[data-partners-submenu]");
const impactExplorer = document.querySelector("[data-impact-explorer]");
document.querySelectorAll("[data-start-here]").forEach((link) => {
    link.addEventListener("keydown", (event) => {
        if (event.key === " " || event.key === "Spacebar" || event.code === "Space") {
            event.preventDefault();
            link.click();
        }
    });
});
const meAgentSearch = document.querySelector("[data-me-agent-search]");
meAgentSearch?.addEventListener("submit", (event) => {
    event.preventDefault();
    const status = meAgentSearch.querySelector("[data-me-agent-search-status]");
    if (!status)
        return;
    status.hidden = false;
    status.textContent = "AI-guided recommendations are not connected yet. Use Start Here to explore the current M&E pathways.";
});
if (landingThemeToggle) {
    const label = landingThemeToggle.querySelector("[data-landing-theme-label]");
    const icon = landingThemeToggle.querySelector(".landing-theme-icon");
    const syncThemeToggle = () => {
        const isLight = document.documentElement.dataset.landingTheme === "light";
        landingThemeToggle.setAttribute("aria-pressed", String(isLight));
        landingThemeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} mode`);
        label.textContent = isLight ? "Dark mode" : "Light mode";
        icon.textContent = isLight ? "☾" : "☀";
    };
    syncThemeToggle();
    landingThemeToggle.addEventListener("click", () => {
        const next = document.documentElement.dataset.landingTheme === "light" ? "dark" : "light";
        document.documentElement.dataset.landingTheme = next;
        try {
            window.localStorage.setItem("landingTheme", next);
        }
        catch (_) { }
        syncThemeToggle();
    });
}
document.querySelectorAll(".landing-contact-form").forEach((form) => {
    const status = form.querySelector(".landing-contact-status");
    const button = form.querySelector('button[type="submit"]');
    const email = form.querySelector("[data-contact-email]");
    const emailHint = form.querySelector("[data-contact-email-hint]");
    const copyButton = form.querySelector("[data-contact-copy]");
    const copyStatus = form.querySelector("[data-contact-copy-status]");
    if (email && emailHint && copyButton && copyStatus) {
        const copyGroup = copyButton.closest(".landing-contact-email");
        if (copyGroup)
            copyGroup.hidden = false;
        const alignHint = () => {
            const left = copyButton.getBoundingClientRect().left;
            const right = left + emailHint.offsetWidth;
            const offset = Math.min(0, document.documentElement.clientWidth - 12 - right);
            emailHint.style.setProperty("--contact-hint-offset", `${offset}px`);
        };
        copyButton.addEventListener("pointerenter", alignHint);
        copyButton.addEventListener("focus", alignHint);
        copyButton.addEventListener("click", async () => {
            alignHint();
            copyStatus.textContent = "";
            emailHint.classList.remove("is-copy-failed");
            try {
                await navigator.clipboard.writeText(email.textContent?.trim() ?? "");
                copyStatus.textContent = "Email copied.";
            }
            catch {
                emailHint.classList.add("is-copy-failed");
                const selection = window.getSelection();
                if (selection) {
                    const range = document.createRange();
                    range.selectNodeContents(email);
                    selection.removeAllRanges();
                    selection.addRange(range);
                }
                copyStatus.textContent = "Automatic copying is unavailable. You can copy the address manually.";
            }
        });
    }
    if (!status || !button)
        return;
    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (button.disabled)
            return;
        const label = button.textContent;
        const payload = Object.fromEntries(new FormData(form));
        button.disabled = true;
        button.textContent = "Sending…";
        status.hidden = false;
        status.textContent = "Sending your message…";
        try {
            const response = await fetch(form.action, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
                signal: AbortSignal.timeout(15000),
            });
            if (response.status === 400 || response.status === 413) {
                status.textContent = "Please check your details and shorten your message if needed.";
                return;
            }
            if (!response.ok)
                throw new Error("Contact submission was not accepted");
            const result = await response.json();
            if (!result || typeof result !== "object" || !("ok" in result) || result.ok !== true) {
                throw new Error("Contact submission was not confirmed");
            }
            form.reset();
            status.textContent = "Thanks for reaching out. Your message was sent.";
        }
        catch {
            status.textContent = "We couldn’t confirm your message was sent. Please try again, or select ‘or email us’ to copy the address.";
        }
        finally {
            button.disabled = false;
            button.textContent = label;
        }
    });
});
if (impactExplorer) {
    const impactInfo = impactExplorer.querySelector(".impact-info");
    const interventions = {
        forest: ["Forest restoration", "Restoring native forests may improve watershed function and habitat.", "Water retention, reduced runoff, and improved water quality.", "Habitat, cultural connections, and community stewardship."],
        stream: ["Stream restoration", "Reconnecting and caring for streams can support water flow and aquatic life.", "Improved channel function and reduced erosion.", "Aquatic habitat, access, and community stewardship."],
        agroforestry: ["Agroforestry", "Integrating trees and crops can support healthy soils and productive landscapes.", "Greater infiltration and reduced surface runoff.", "Food systems, habitat, and place-based livelihoods."],
        fencing: ["Ungulate fencing", "Protecting restoration areas from feral ungulates can help native vegetation recover.", "Less soil disturbance and sediment movement.", "Native habitat and long-term restoration success."],
        loi: ["Loʻi kalo restoration", "Restoring loʻi kalo can reconnect water, food cultivation, and cultural practice.", "Water storage, flow management, and sediment retention.", "Cultural knowledge, food systems, and community connection to ʻāina."],
        rain: ["Rain gardens", "Planted rain gardens can capture runoff close to where rain falls.", "Runoff reduction, infiltration, and water filtration.", "Greener public spaces and local stewardship."],
        loko: ["Loko iʻa restoration", "Restoring Hawaiian fishponds can renew coastal habitat and cultural food systems.", "Coastal water exchange and water quality.", "Aquatic habitat, cultural practice, and food resilience."],
        coast: ["Coastal restoration", "Restoring coastal ecosystems may help shorelines respond to changing conditions.", "Potential wave attenuation and reduced coastal flooding.", "Coastal habitat, access, and community resilience."],
    };
    impactExplorer.querySelectorAll("[data-impact]").forEach((button) => {
        button.addEventListener("click", () => {
            const key = button.dataset.impact;
            const content = key ? interventions[key] : undefined;
            if (!content)
                return;
            impactExplorer.querySelectorAll("[data-impact]").forEach((item) => {
                item.setAttribute("aria-pressed", String(item.dataset.impact === key));
            });
            impactExplorer.querySelector("[data-impact-title]").textContent = content[0];
            impactExplorer.querySelector("[data-impact-description]").textContent = content[1];
            impactExplorer.querySelector("[data-impact-hydrology]").textContent = content[2];
            impactExplorer.querySelector("[data-impact-social]").textContent = content[3];
            impactInfo.hidden = false;
        });
    });
    impactExplorer.querySelector("[data-impact-close]")?.addEventListener("click", () => {
        impactInfo.hidden = true;
        impactExplorer.querySelectorAll("[data-impact]").forEach((item) => item.setAttribute("aria-pressed", "false"));
    });
}
const personaRoutes = {
    community: "",
    researcher: "./pages/research-evidence.html",
    government: "",
    funder: "",
    student: "",
    browsing: "",
};
let selectedPersona = "";
if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
        const isOpen = nav.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });
}
function closeExploreMenu() {
    if (!exploreToggle || !exploreMenu) {
        return;
    }
    exploreMenu.hidden = true;
    exploreToggle.setAttribute("aria-expanded", "false");
    if (partnersToggle && partnersSubmenu) {
        partnersSubmenu.hidden = true;
        partnersToggle.setAttribute("aria-expanded", "false");
    }
}
function closePrimaryMenus(exceptMenu = null) {
    primaryMenuDetails.forEach((menu) => {
        if (menu !== exceptMenu) {
            menu.open = false;
        }
    });
}
primaryMenuDetails.forEach((menu) => {
    menu.addEventListener("toggle", () => {
        if (!menu.open)
            return;
        closePrimaryMenus(menu);
        closeExploreMenu();
    });
    menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => closePrimaryMenus());
    });
});
if (exploreToggle && exploreMenu) {
    exploreToggle.addEventListener("click", () => {
        const willOpen = exploreMenu.hidden;
        if (willOpen) {
            closePrimaryMenus();
        }
        exploreMenu.hidden = !willOpen;
        exploreToggle.setAttribute("aria-expanded", String(willOpen));
    });
    exploreMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", closeExploreMenu);
    });
    document.addEventListener("click", (event) => {
        if (!exploreMenu.hidden &&
            !exploreMenu.contains(event.target) &&
            !exploreToggle.contains(event.target)) {
            closeExploreMenu();
        }
        if (primaryMenuDetails.length &&
            primaryMenuNav &&
            !primaryMenuNav.contains(event.target)) {
            closePrimaryMenus();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            if (!exploreMenu.hidden) {
                closeExploreMenu();
                exploreToggle.focus();
            }
            else {
                const openPrimaryMenu = Array.from(primaryMenuDetails).find((menu) => menu.open);
                if (openPrimaryMenu) {
                    closePrimaryMenus();
                    openPrimaryMenu.querySelector("summary")?.focus();
                }
            }
        }
    });
}
if (partnersToggle && partnersSubmenu) {
    partnersToggle.addEventListener("click", () => {
        const willOpen = partnersSubmenu.hidden;
        partnersSubmenu.hidden = !willOpen;
        partnersToggle.setAttribute("aria-expanded", String(willOpen));
        partnersToggle.setAttribute("aria-label", willOpen ? "Hide partner categories" : "Show partner categories");
    });
}
function closePersonaModal() {
    if (!personaModal) {
        return;
    }
    personaModal.hidden = true;
    document.body.classList.remove("persona-modal-open");
    window.localStorage.setItem("personaModalDismissed", "true");
}
function openPersonaModal() {
    if (!personaModal) {
        return;
    }
    personaModal.hidden = false;
    document.body.classList.add("persona-modal-open");
}
if (personaModal && personaCards.length && personaConfirmButton) {
    const hasDismissedModal = window.localStorage.getItem("personaModalDismissed") === "true";
    if (!hasDismissedModal) {
        openPersonaModal();
    }
    personaOpenButtons.forEach((button) => {
        button.addEventListener("click", () => {
            openPersonaModal();
        });
    });
    personaCards.forEach((card) => {
        card.addEventListener("click", () => {
            selectedPersona = card.dataset.personaKey || "";
            const route = personaRoutes[selectedPersona];
            personaCards.forEach((item) => {
                item.classList.toggle("is-selected", item === card);
            });
            personaConfirmButton.disabled = !selectedPersona;
            if (route) {
                window.location.href = route;
            }
        });
    });
    personaCloseButtons.forEach((button) => {
        button.addEventListener("click", closePersonaModal);
    });
    personaConfirmButton.addEventListener("click", () => {
        if (!selectedPersona) {
            return;
        }
        const route = personaRoutes[selectedPersona];
        if (route) {
            window.location.href = route;
            return;
        }
        closePersonaModal();
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && !personaModal.hidden) {
            closePersonaModal();
        }
    });
}
function getRiskLevel(riskScore) {
    if (typeof riskScore !== "number")
        return "None";
    if (riskScore < 30)
        return "Low";
    if (riskScore < 60)
        return "Moderate";
    return "High";
}
function updateFloodPanel(record) {
    if (!floodLocation ||
        !floodStatus ||
        !floodLevel ||
        !floodUpdated ||
        !floodSummary ||
        !floodDetailPopulation ||
        !floodDetailRent ||
        !floodDetailCaseCount ||
        !floodPanelFoot) {
        return;
    }
    if (!record) {
        floodLocation.textContent = "No region selected";
        floodStatus.textContent = "Click a boundary to inspect business data";
        floodLevel.textContent = "No data";
        floodLevel.dataset.level = "None";
        floodUpdated.textContent = "GEOID unavailable";
        floodSummary.textContent =
            "This sidebar updates when you click a map region. Regions without joined business data show a fallback state.";
        floodDetailPopulation.textContent = "No data available";
        floodDetailRent.textContent = "No data available";
        floodDetailCaseCount.textContent = "No data available";
        floodPanelFoot.textContent =
            "The map is generated from boundary GeoJSON and joined business records.";
        return;
    }
    const hasBusinessData = Boolean(record.businessData);
    floodLocation.textContent = record.name;
    floodUpdated.textContent = `GEOID ${record.geoid}`;
    if (!hasBusinessData) {
        floodStatus.textContent = "No data available";
        floodLevel.textContent = "No data";
        floodLevel.dataset.level = "None";
        floodSummary.textContent =
            "This boundary exists in the GeoJSON dataset but does not have a matching business record.";
        floodDetailPopulation.textContent = "No data available";
        floodDetailRent.textContent = "No data available";
        floodDetailCaseCount.textContent = "No data available";
        floodPanelFoot.textContent =
            "Add a matching business record with the same GEOID to populate this region.";
        return;
    }
    floodStatus.textContent = `Risk score ${record.businessData.riskScore}`;
    floodLevel.textContent = getRiskLevel(record.businessData.riskScore);
    floodLevel.dataset.level = getRiskLevel(record.businessData.riskScore);
    floodSummary.textContent = record.businessData.description;
    floodDetailPopulation.textContent = record.businessData.population.toLocaleString();
    floodDetailRent.textContent = `$${record.businessData.rent.toLocaleString()}`;
    floodDetailCaseCount.textContent = record.businessData.caseCount.toLocaleString();
    floodPanelFoot.textContent =
        "Hover highlights a region. Clicking locks the selection and opens a popup on the map.";
}
if (floodMapCanvas &&
    typeof window.L !== "undefined" &&
    floodLocation &&
    floodStatus &&
    floodLevel &&
    floodUpdated &&
    floodSummary &&
    floodDetailPopulation &&
    floodDetailRent &&
    floodDetailCaseCount &&
    floodPanelFoot) {
    const map = window.L.map(floodMapCanvas, {
        zoomControl: true,
        scrollWheelZoom: false,
        attributionControl: true,
    }).setView([37.79, -122.425], 14);
    const basemapBounds = [
        [37.765, -122.455],
        [37.812, -122.392],
    ];
    // Basemap layer:
    // Use a local satellite-inspired illustration instead of a third-party tile
    // service so the map keeps pan/zoom behavior while staying visually custom.
    window.L.imageOverlay("./assets/images/map-basemap-satellite.svg", basemapBounds, {
        opacity: 1,
        interactive: false,
        className: "flood-map-basemap",
    }).addTo(map);
    function getRiskFillColor(riskScore) {
        if (typeof riskScore !== "number") {
            return "#94a3b8";
        }
        if (riskScore < 30) {
            return "#dbeafe";
        }
        if (riskScore < 60) {
            return "#7dd3fc";
        }
        if (riskScore < 80) {
            return "#0ea5e9";
        }
        return "#075985";
    }
    function getFeatureStyle(feature, selectedGeoid) {
        const isSelected = feature?.properties.GEOID === selectedGeoid;
        return {
            color: isSelected ? "#0f172a" : "#ffffff",
            weight: isSelected ? 3 : 1.5,
            fillColor: getRiskFillColor(feature?.properties.businessData?.riskScore),
            fillOpacity: isSelected ? 0.9 : 0.74,
        };
    }
    async function loadDataDrivenMap() {
        try {
            const [boundaryResponse, businessResponse] = await Promise.all([
                window.fetch("./assets/data/boundaries.geojson"),
                window.fetch("./assets/data/businessData.json"),
            ]);
            if (!boundaryResponse.ok || !businessResponse.ok) {
                throw new Error("Failed to load map data files.");
            }
            const boundaries = await boundaryResponse.json();
            const businessRecords = await businessResponse.json();
            // Data join logic:
            // Match business records onto GeoJSON features by GEOID so each polygon
            // can render both style and sidebar details from one unified object.
            const businessByGeoid = new Map(businessRecords.map((record) => [record.geoid, record]));
            const joinedFeatures = {
                ...boundaries,
                features: boundaries.features.map((feature) => ({
                    ...feature,
                    properties: {
                        ...feature.properties,
                        businessData: businessByGeoid.get(feature.properties.GEOID),
                    },
                })),
            };
            let selectedGeoid = null;
            let geoJsonLayer = null;
            let activePopup = null;
            function renderSelection(feature, layer) {
                selectedGeoid = feature.properties.GEOID;
                if (geoJsonLayer) {
                    geoJsonLayer.setStyle((item) => getFeatureStyle(item, selectedGeoid));
                }
                updateFloodPanel({
                    name: feature.properties.NAME,
                    geoid: feature.properties.GEOID,
                    businessData: feature.properties.businessData,
                });
                if (activePopup) {
                    map.closePopup(activePopup);
                }
                const center = layer.getBounds().getCenter();
                const popupContent = `
          <div class="map-popup">
            <strong>${feature.properties.NAME}</strong><br />
            Risk Score: ${typeof feature.properties.businessData?.riskScore === "number"
                    ? feature.properties.businessData.riskScore
                    : "No data available"}
          </div>
        `;
                // Click event:
                // Keep selected polygon, popup, and sidebar in sync from the same click.
                activePopup = L.popup({
                    closeButton: false,
                    offset: [0, -8],
                })
                    .setLatLng(center)
                    .setContent(popupContent)
                    .openOn(map);
            }
            // GeoJSON boundary layer
            geoJsonLayer = L.geoJSON(joinedFeatures, {
                style: (feature) => getFeatureStyle(feature, selectedGeoid),
                onEachFeature: (feature, featureLayer) => {
                    const layer = featureLayer;
                    layer.bindTooltip(feature.properties.NAME, {
                        sticky: true,
                        className: "flood-map-tooltip",
                    });
                    layer.on({
                        mouseover: () => {
                            layer.setStyle({
                                weight: 3,
                                color: "#0f172a",
                                fillOpacity: 0.9,
                            });
                            layer.bringToFront();
                        },
                        mouseout: () => {
                            layer.setStyle(getFeatureStyle(feature, selectedGeoid));
                        },
                        click: () => {
                            renderSelection(feature, layer);
                        },
                    });
                },
            }).addTo(map);
            const defaultFeature = joinedFeatures.features.find((feature) => feature.properties.GEOID === "06075010300");
            const defaultLayer = geoJsonLayer
                .getLayers()
                .find((layer) => layer.feature?.properties?.GEOID === "06075010300");
            if (defaultFeature && defaultLayer) {
                renderSelection(defaultFeature, defaultLayer);
            }
            else {
                updateFloodPanel(null);
            }
            map.fitBounds(geoJsonLayer.getBounds(), { padding: [24, 24] });
        }
        catch (error) {
            updateFloodPanel(null);
            floodStatus.textContent = "Unable to load map data";
            floodSummary.textContent =
                error instanceof Error
                    ? error.message
                    : "Unexpected error while loading the boundary and business datasets.";
        }
    }
    loadDataDrivenMap();
    map.whenReady(() => {
        window.setTimeout(() => map.invalidateSize(), 120);
    });
}
const watershedReveal = document.querySelector('[data-watershed-reveal]');
if (watershedReveal) {
    const button = watershedReveal.querySelector('[data-watershed-open]');
    const back = watershedReveal.querySelector('[data-watershed-back]');
    const content = watershedReveal.querySelector('.impact-explorer');
    const intro = watershedReveal.querySelector('.watershed-introduction');
    const setOpen = (open, focus = true) => {
        watershedReveal.classList.toggle('is-open', open);
        content.inert = !open;
        content.setAttribute('aria-hidden', String(!open));
        intro.inert = open;
        intro.setAttribute('aria-hidden', String(open));
        button.setAttribute('aria-expanded', String(open));
        if (focus)
            (open ? back : button).focus({ preventScroll: true });
    };
    button.addEventListener('click', () => setOpen(true));
    back.addEventListener('click', () => setOpen(false));
    setOpen(false, false);
}
const topicCarousel = document.querySelector('[data-topic-carousel]');
if (topicCarousel) {
    const cards = [...topicCarousel.children];
    const dotsHost = document.querySelector('[data-topic-dots]');
    let active = 0;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const go = (index) => {
        const target = Math.max(0, Math.min(cards.length - 1, index));
        topicCarousel.scrollTo({ left: cards[target].offsetLeft - cards[0].offsetLeft, behavior: reducedMotion.matches ? 'instant' : 'smooth' });
    };
    cards.forEach((card, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Show ${card.querySelector('strong').textContent}`);
        dot.addEventListener('click', () => go(i));
        dotsHost.append(dot);
    });
    const syncTopics = () => {
        const position = topicCarousel.scrollLeft;
        active = cards.reduce((best, card, i) => Math.abs(card.offsetLeft - cards[0].offsetLeft - position) < Math.abs(cards[best].offsetLeft - cards[0].offsetLeft - position) ? i : best, 0);
        [...dotsHost.children].forEach((dot, i) => dot.setAttribute('aria-current', String(i === active)));
        document.querySelector('[data-topic-prev]').disabled = position <= 1;
        document.querySelector('[data-topic-next]').disabled = position >= topicCarousel.scrollWidth - topicCarousel.clientWidth - 1;
    };
    document.querySelector('[data-topic-prev]').addEventListener('click', () => go(active - 1));
    document.querySelector('[data-topic-next]').addEventListener('click', () => go(active + 1));
    topicCarousel.addEventListener('scroll', syncTopics, { passive: true });
    window.addEventListener('resize', syncTopics);
    syncTopics();
}
// Shared landing navigation: only one dropdown can be open at a time.
(() => {
    const menus = [...document.querySelectorAll('.nature-nav-dropdown')];
    if (!menus.length)
        return;
    const close = (except) => menus.forEach(menu => { if (menu !== except)
        menu.open = false; });
    const nav = menus[0].closest('.nature-navigation');
    const links = nav.querySelector('.nature-navigation-links');
    links.id = 'primary-navigation-links';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'nature-menu-toggle';
    toggle.textContent = 'Menu';
    toggle.setAttribute('aria-controls', links.id);
    const home = document.getElementById('hub-home');
    const behindMenu = home?.querySelectorAll('.hub-opening > :not(nav), .landing-main');
    const setMenu = (expanded) => {
        if (expanded !== nav.classList.contains('menu-expanded')) {
            behindMenu?.forEach(element => { element.inert = expanded; });
        }
        nav.classList.toggle('menu-expanded', expanded);
        toggle.setAttribute('aria-expanded', String(expanded));
        if (!expanded)
            close();
    };
    links.before(toggle);
    nav.classList.add('has-menu-toggle');
    // The opening and the home hero share one navigation, including its Get Started link.
    const action = nav.querySelector('.nature-nav-contact');
    const compact = window.matchMedia(home
        ? '(max-width: 760px), (max-width: 960px) and (max-height: 540px)'
        : '(max-width: 760px)');
    const syncLayout = () => {
        setMenu(false);
        if (!home || !action)
            return;
        home.classList.toggle('compact-nav', compact.matches);
        if (compact.matches)
            links.append(action);
        else
            links.after(action);
    };
    syncLayout();
    compact.addEventListener('change', syncLayout);
    toggle.addEventListener('click', () => setMenu(!nav.classList.contains('menu-expanded')));
    document.addEventListener('click', event => {
        if (!nav.contains(event.target) || event.target?.closest('a'))
            setMenu(false);
    });
    menus.forEach(menu => {
        menu.querySelector('summary')?.addEventListener('click', () => close(menu));
        menu.addEventListener('toggle', () => { if (menu.open)
            close(menu); });
        menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => close()));
    });
    document.addEventListener('click', event => { if (!menus.some(menu => menu.contains(event.target)))
        close(); });
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape')
            return;
        const opened = menus.find(menu => menu.open);
        // Consume Escape before the opening dialog treats it as a request to enter the site.
        if (home && (opened || nav.classList.contains('menu-expanded')))
            event.preventDefault();
        close();
        if (opened)
            opened.querySelector('summary')?.focus();
        else if (nav.classList.contains('menu-expanded')) {
            setMenu(false);
            toggle.focus();
        }
    });
})();
// The Partners link and its category disclosure are independent controls.
(() => {
    const item = document.querySelector('.partner-nav-item');
    if (!item)
        return;
    const toggle = item.querySelector('.partner-nav-toggle');
    const panel = item.querySelector('.partner-nav-links');
    const about = item.closest('details');
    const show = (expanded) => {
        panel.hidden = !expanded;
        toggle.setAttribute('aria-expanded', String(expanded));
    };
    let pinned = false;
    const dismiss = () => {
        pinned = false;
        show(false);
    };
    item.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse')
            show(true);
    });
    item.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse' && !pinned && !panel.contains(document.activeElement))
            dismiss();
    });
    toggle.addEventListener('click', () => {
        pinned = !pinned;
        show(pinned);
    });
    item.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !panel.hidden) {
            event.stopPropagation();
            dismiss();
            toggle.focus();
        }
    });
    item.addEventListener('focusout', event => {
        if (!item.contains(event.relatedTarget))
            dismiss();
    });
    about.addEventListener('toggle', () => { if (!about.open)
        dismiss(); });
})();
// Keep long words intact when a page title shares its row with a sidebar.
(() => {
    const title = document.querySelector("h1");
    if (!title || !window.ResizeObserver)
        return;
    const context = document.createElement("canvas").getContext("2d");
    if (!context)
        return;
    context.font = "600 100px Arial, sans-serif";
    const words = title.innerText.toUpperCase().split(/[\s-]+/);
    const widest = Math.max(...words.map(word => context.measureText(word).width - 5.5 * word.length));
    if (widest <= 0)
        return;
    new ResizeObserver(([entry]) => {
        const width = entry.contentRect.width;
        if (width > 1)
            title.style.setProperty("--title-fit", Math.floor(width * 100 / widest) + "px");
    }).observe(title);
})();
