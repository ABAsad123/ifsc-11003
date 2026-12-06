
// Find the theme button
const themeButton = document.getElementById("theme-toggle");

// Check if the button exists
if (themeButton) {

    // Listen for clicks on the button
    themeButton.addEventListener("click", function () {

        // Switch between dark and light mode
        document.body.classList.toggle("light-mode");

        // Check which theme is currently active
        const lightModeActive = document.body.classList.contains("light-mode");

        // Update the button text
        if (lightModeActive) {
            themeButton.textContent = "Dark Mode";
            themeButton.setAttribute("aria-label", "Switch to dark mode");
            themeButton.setAttribute("aria-pressed", "true");
        } else {
            themeButton.textContent = "Light Mode";
            themeButton.setAttribute("aria-label", "Switch to light mode");
            themeButton.setAttribute("aria-pressed", "false");
        }

    });

}
