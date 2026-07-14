 const uiTranslations = {
            en: {
                appTitle: "CBSE Board Syllabus Games",
                enterBtn: "Click here to enter",
                selectClass: "Select Class",
                classPrefix: "Class",
                backBtn: "← Back",
                mainBtn: "🏠 Main Page",
                ainame: "AI",
                comingSoon: "Coming Soon! No games added yet."
            },
        };
    const gamesRepository = {
"AI": {
    6: [
        {
            chapter: { en: "Chapter 1" },
            topic: { en: "Introduction to Artificial Intelligence and Everyday Examples." },
            url: { en: "https://wordwall.net/play/115956/399/119" },
            embed_en: `
                <div 
                style="width:100%;
                display:flex;
                flex-direction:column;gap:8px;
                min-height:635px;">
                <iframe src="https://wayground.com/embed/quiz/6a55c71b61f4b65141088bd6" 
                title=" - Wayground" style="flex:1;" 
                frameBorder="0" allowfullscreen>
                </iframe>
                </div>
            `
        },
        {
            chapter: { en: "Chapter 2" },
            topic: { en: "Basic Data Concepts" },
            url: { en: "https://wordwall.net/play/115957/445/623" },
            embed_en: `
                 <iframe 
                allow="fullscreen;
                 autoplay; 
                 allow-top-navigation-by-user-activation" 
                 allowfullscreen width="795" height="690" frameborder="0" 
                 src="https://www.educaplay.com/game/29904131-chapter_2_basic_data_concepts.html">
                 </iframe>
            `
        },
        {
            chapter: { en: "Chapter 3" },
            topic: { en: "Simple Pattern Recognition and Decision Making" },
            url: { en: "https://wordwall.net/play/115976/676/254" },
            embed_en: `
                <iframe 
               style="max-width:100%" 
               src="https://wordwall.net/embed/631619124de24043b283457d56ce3612?themeId=48&templateId=36&fontStackId=0" 
               width="500" 
               height="380" 
               frameborder="0" 
               allowfullscreen>
               </iframe>
            `
        } ],
    7:[
        {
            chapter: { en: "Chapter 1" },
            topic: { en: "AI Domains and Applications" },
            url: { en: "https://wordwall.net/play/115977/316/875" },
            embed_en: `
                <iframe
                    src="https://wordwall.net/play/115977/316/875"
                    width="100%"
                    height="600"
                    frameborder="0"
                    allowfullscreen>
                </iframe>
            `
        },
        {
            chapter: { en: "Chapter 2" },
            topic: { en: "AI in Industries" },
            url: { en: "https://wordwall.net/play/115977/614/975" },
            embed_en: `
                <iframe
                    src="https://wordwall.net/play/115977/614/975"
                    width="100%"
                    height="600"
                    frameborder="0"
                    allowfullscreen>
                </iframe>
            `
        },
        {
            chapter: { en: "Chapter 3" },
            topic: { en: "Data Visualization and Analysis" },
            url: { en: "https://wordwall.net/play/115977/809/147" },
            embed_en: `
                <iframe
                    src="https://wordwall.net/play/115977/809/147"
                    width="100%"
                    height="600"
                    frameborder="0"
                    allowfullscreen>
                </iframe>
            `
        } ],
    8:[
        {
            chapter: { en: "Chapter 1" },
            topic: { en: "AI Project Lifecycle" },
            url: { en: "https://wordwall.net/play/115978/671/363" },
            embed_en: `
                <iframe
                    src="https://wordwall.net/play/115978/671/363"
                    width="100%"
                    height="600"
                    frameborder="0"
                    allowfullscreen>
                </iframe>
            `
        },
        {
            chapter: { en: "Chapter 2" },
            topic: { en: "Artificial Intelligence and Its Applications" },
            url: { en: "https://wordwall.net/play/115978/938/902" },
            embed_en: `
                <iframe
                    src="https://wordwall.net/play/115978/938/902"
                    width="100%"
                    height="600"
                    frameborder="0"
                    allowfullscreen>
                </iframe>
            `
        },
        {
            chapter: { en: "Chapter 3" },
            topic: { en: "Data and Fairness in AI" },
            url: { en: "https://wordwall.net/play/115979/176/307" },
            embed_en: `
                <iframe
                    src="https://wordwall.net/play/115979/176/307"
                    width="100%"
                    height="600"
                    frameborder="0"
                    allowfullscreen>
                </iframe>
            `
        }
    ]
}
};
let currentScreen = "home";
let currentLang = "en";
let selectedClass = null;
let currentGame = null;

function setLanguage(langCode) {
    currentLang = langCode;

    const dict = uiTranslations[langCode];

    document.getElementById("txt-app-title").innerText = dict.appTitle;
    document.getElementById("txt-enter-btn").innerText = dict.enterBtn;
    document.getElementById("btn-back").innerText = dict.backBtn;
    document.getElementById("btn-main").innerText = dict.mainBtn;

    document.querySelectorAll(".txt-class-prefix").forEach(span => {
        span.innerText = dict.classPrefix;
    });

    document.getElementById("grade-screen-title").innerText =
        `${dict.ainame} - ${dict.selectClass}`;

    if (selectedClass) {
        loadGames(selectedClass);
    }
}

function navigateTo(screenName) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(`screen-${screenName}`).classList.add("active");

    const navBar = document.getElementById("navigation-bar");

    navBar.style.display =
        screenName === "home" ? "none" : "flex";

    currentScreen = screenName;
}

function openGame(game) {

    currentGame = game;

    document.getElementById("player-title").innerText =
        `${game.chapter[currentLang]} - ${game.topic[currentLang]}`;

    document.getElementById("game-player-container").innerHTML =
        game.embed_en;

    navigateTo("player");
}

function loadGames(classId) {

    selectedClass = classId;

    const container =
        document.getElementById("games-list-container");

    const title =
        document.getElementById("selected-class-title");

    const dict =
        uiTranslations[currentLang];

    title.innerText =
        `${dict.ainame} : ${dict.classPrefix} ${classId}`;

    container.innerHTML = "";

    // AI is the only subject
    const games = gamesRepository["AI"]?.[classId] || [];

    if (games.length > 0) {

        games.forEach(game => {

            const gameCard = document.createElement("a");

            gameCard.href = "#";
            gameCard.className = "item-link game-link";

            gameCard.innerHTML = `
                <div class="chapter-title">
                    ${game.chapter[currentLang]}
                </div>

                <div>
                    ${game.topic[currentLang]}
                </div>

                <div style="
                    margin-top:10px;
                    color:#21A0D2;
                    font-size:0.9rem;
                    font-weight:bold;">
                    ▶ Play Game
                </div>
            `;

            gameCard.onclick = function (e) {
                e.preventDefault();
                openGame(game);
            };

            container.appendChild(gameCard);
        });

    } else {

        container.innerHTML = `
            <p style="color:#666;padding:20px;">
                ${dict.comingSoon}
            </p>`;
    }

    navigateTo("games");
}

function goBack() {

    if (currentScreen === "additional-games") {
        navigateTo("games");
    }

    else if (currentScreen === "player") {
        navigateTo("games");
    }

    else if (currentScreen === "games") {
        selectedClass = null;
        navigateTo("grades");
    }

    else if (currentScreen === "grades") {
        navigateTo("home");
    }
}

function goMain() {
    selectedClass = null;
    navigateTo("home");
}

window.onload = function () {
    setLanguage("en");
};
