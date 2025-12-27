document.addEventListener("DOMContentLoaded", () => {
    console.log("CV cargado correctamente en Codilink 🚀");

    const languages = document.querySelectorAll(".languages span");
    languages.forEach(lang => {
        lang.addEventListener("mouseover", () => {
            lang.style.backgroundColor = "#d4af37";
            lang.style.color = "#000";
        });

        lang.addEventListener("mouseout", () => {
            lang.style.backgroundColor = "#1a1a1a";
            lang.style.color = "#d4af37";
        });
    });
});
