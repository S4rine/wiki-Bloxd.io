console.log("Bloxd Wiki chargé");

// =========================
// MODE SOMBRE / CLAIR
// =========================

const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme){
    if(theme === "light"){
        document.body.classList.add("light");
        if(themeBtn) themeBtn.textContent = "☀️ Mode clair";
    } else {
        document.body.classList.remove("light");
        if(themeBtn) themeBtn.textContent = "🌙 Mode sombre";
    }
}

// charger au démarrage
const savedTheme = localStorage.getItem("theme") || "dark";
applyTheme(savedTheme);

// bouton
if(themeBtn){
    themeBtn.addEventListener("click", () => {

        let newTheme = document.body.classList.contains("light")
            ? "dark"
            : "light";

        localStorage.setItem("theme", newTheme);
        applyTheme(newTheme);
    });
}


// =========================
// RECHERCHE
// =========================

const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

if(searchInput){

    searchInput.addEventListener("input", () => {

        const value = searchInput.value.toLowerCase();

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if(text.includes(value)){
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}


// =========================
// LEADERBOARD
// =========================

const players = [
    { name: "BloxdKing", score: 5820 },
    { name: "PvPMaster", score: 5400 },
    { name: "SpeedRunner", score: 4900 },
    { name: "BuilderPro", score: 4200 },
    { name: "MoonWalker", score: 3900 }
];

const leaderboardBody = document.getElementById("leaderboardBody");

if(leaderboardBody){

    players
    .sort((a,b) => b.score - a.score)
    .forEach((p, i) => {

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>#${i + 1}</td>
            <td>${p.name}</td>
            <td>${p.score}</td>
        `;

        leaderboardBody.appendChild(tr);

    });

}


// =========================
// FAVORIS (LOCALSTORAGE)
// =========================

const favoritesList = document.getElementById("favoritesList");

function getFavorites(){
    return JSON.parse(localStorage.getItem("favorites")) || [];
}

function saveFavorites(data){
    localStorage.setItem("favorites", JSON.stringify(data));
}

function renderFavorites(){

    if(!favoritesList) return;

    const favs = getFavorites();

    favoritesList.innerHTML = "";

    if(favs.length === 0){
        favoritesList.innerHTML = "<li>Aucun favori</li>";
        return;
    }

    favs.forEach((f, index) => {

        const li = document.createElement("li");

        li.innerHTML = `
            <span>${f}</span>
            <button data-index="${index}" class="remove-btn">X</button>
        `;

        favoritesList.appendChild(li);

    });

}

renderFavorites();

document.addEventListener("click", (e) => {

    if(e.target.classList.contains("remove-btn")){

        const index = e.target.dataset.index;

        const favs = getFavorites();

        favs.splice(index, 1);

        saveFavorites(favs);

        renderFavorites();
    }

});


// =========================
// AJOUT FAVORIS BOUTON
// =========================

document.querySelectorAll(".card").forEach(card => {

    const title = card.querySelector("h3")?.innerText;

    const btn = document.createElement("button");
    btn.innerText = "⭐ Favori";
    btn.style.marginTop = "10px";

    btn.addEventListener("click", () => {

        const favs = getFavorites();

        if(!favs.includes(title)){
            favs.push(title);
            saveFavorites(favs);
            renderFavorites();
        }

    });

    card.appendChild(btn);

});