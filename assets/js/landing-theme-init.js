"use strict";
// Apply the saved theme in the head before the page is painted.
try {
    if (localStorage.getItem("landingTheme") === "light") {
        document.documentElement.dataset.landingTheme = "light";
    }
}
catch {
    // Storage can be unavailable. Keep the default theme in that case.
}
