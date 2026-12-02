
function searchWebsite() {
    const query = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    const items = document.querySelectorAll(
        ".player, .news-card, .match-card"
    );

    let found = 0;

    items.forEach(function(item) {
        if (query === "" || item.textContent.toLowerCase().includes(query)) {
            item.style.display = "";
            found++;
        } else {
            item.style.display = "none";
        }
    });

    document.getElementById("noResult").style.display =
        found === 0 ? "block" : "none";
}
