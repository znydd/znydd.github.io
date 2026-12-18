const year = document.querySelector("#year");

if (year) {
    year.textContent = new Date().getFullYear();
}

const projectCategoryButtons = document.querySelectorAll("#Projects button[aria-controls]");

projectCategoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        projectCategoryButtons.forEach((categoryButton) => {
            const selected = categoryButton === button;
            const panel = document.getElementById(categoryButton.getAttribute("aria-controls"));

            categoryButton.setAttribute("aria-pressed", String(selected));
            panel.classList.toggle("invisible", !selected);
            panel.classList.toggle("pointer-events-none", !selected);
            panel.classList.toggle("select-none", !selected);
            panel.inert = !selected;

            if (selected) {
                panel.removeAttribute("aria-hidden");
            } else {
                panel.setAttribute("aria-hidden", "true");
            }
        });
    });
});

document.querySelectorAll("summary a").forEach((link) => {
    link.addEventListener("click", (event) => {
        event.stopPropagation();
    });
});
