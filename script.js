const btn = document.getElementById("theme-toggle");
const currentTheme = localStorage.getItem("theme");

// Verifica se o usuário já visitou e escolheu um tema antes
if (currentTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
}

btn.addEventListener("click", () => {
    let theme = document.documentElement.getAttribute("data-theme");

    if (theme === "dark") {
        document.documentElement.setAttribute("data-theme", "light");
        localStorage.setItem("theme", "light");
    } else {
        document.documentElement.setAttribute("data-theme", "dark");
        localStorage.setItem("theme", "dark");
    }
});