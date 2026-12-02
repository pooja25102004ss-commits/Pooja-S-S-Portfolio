
// =====================================
// 1. AUTOMATIC FOOTER YEAR
// =====================================

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Pooja S S. All Rights Reserved.`;
}


// =====================================
// 2. NAVIGATION LINK ACCESSIBILITY
// =====================================

const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveNavigation() {
    navLinks.forEach(link => {
        link.removeAttribute("aria-current");

        if (link.hash === window.location.hash) {
            link.setAttribute("aria-current", "location");
        }
    });
}

navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.forEach(item => {
            item.removeAttribute("aria-current");
        });

        link.setAttribute("aria-current", "location");
    });
});

window.addEventListener("hashchange", updateActiveNavigation);

updateActiveNavigation();


// =====================================
// 3. RESUME DOWNLOAD LINKS
// =====================================

const resumeLinks = document.querySelectorAll(
    'a[href="resume/Pooja_SS_Resume.pdf"]'
);

resumeLinks.forEach(link => {
    link.setAttribute("download", "Pooja_SS_Resume.pdf");
});


// =====================================
// 4. WEBSITE LOADED
// =====================================

console.log("Pooja S S Portfolio loaded successfully!");
