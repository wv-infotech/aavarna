const video = document.querySelector(".hero-video");

if (video) {
    video.play().catch(() => {
        console.log("Video autoplay will retry when playback is available.");
    });
}

/* REPEATING SCROLL REVEAL */

document.addEventListener("DOMContentLoaded", () => {

    const elements = document.querySelectorAll(
        ".collections-heading, .collection-card, .collections-footer"
    );

    elements.forEach(element => {
        element.classList.add("js-reveal");
    });

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
            } else {
                entry.target.classList.remove("is-revealed");
            }

        });

    }, {
        threshold: 0.15
    });

    elements.forEach(element => {
        observer.observe(element);
    });

});

/* CRAFTSMANSHIP REVEAL */

const craftSection = document.querySelector(".craftsmanship-content");

if (craftSection) {
    craftSection.classList.add("js-reveal");

    const craftObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-revealed");
            } else {
                entry.target.classList.remove("is-revealed");
            }
        });
    }, {
        threshold: 0.2
    });

    craftObserver.observe(craftSection);
}

/* FULLSCREEN MENU CONTROLS */

const menuToggle = document.querySelector(".menu-toggle");
const menuOverlay = document.querySelector(".menu-overlay");
const menuClose = document.querySelector(".menu-close");
const menuLinks = document.querySelectorAll(".menu-link");

function openMenu() {
    if (!menuOverlay) return;

    menuOverlay.classList.add("active");
    document.body.classList.add("menu-open");
}

function closeMenu() {
    if (!menuOverlay) return;

    menuOverlay.classList.remove("active");
    document.body.classList.remove("menu-open");
}

if (menuToggle) {
    menuToggle.addEventListener("click", openMenu);
}

if (menuClose) {
    menuClose.addEventListener("click", closeMenu);
}

menuLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
});

/* FULLSCREEN SEARCH CONTROLS */

const searchToggle = document.querySelector(".search-toggle");
const searchOverlay = document.querySelector(".search-overlay");
const searchClose = document.querySelector(".search-close");
const searchInput = document.querySelector(".search-input");
const searchResults = document.querySelectorAll(".search-result");

function openSearch() {
    if (!searchOverlay) return;

    searchOverlay.classList.add("active");
    document.body.classList.add("search-open");

    if (menuOverlay) {
        menuOverlay.classList.remove("active");
        document.body.classList.remove("menu-open");
    }

    setTimeout(() => {
        if (searchInput) searchInput.focus();
    }, 500);
}

function closeSearch() {
    if (!searchOverlay) return;

    searchOverlay.classList.remove("active");
    document.body.classList.remove("search-open");

    if (searchInput) {
        searchInput.value = "";
    }

    searchResults.forEach(result => {
        result.style.display = "";
    });
}

if (searchToggle) {
    searchToggle.addEventListener("click", openSearch);
}

if (searchClose) {
    searchClose.addEventListener("click", closeSearch);
}

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const searchValue = this.value.toLowerCase().trim();

        searchResults.forEach(result => {
            const text = result.textContent.toLowerCase();

            result.style.display = text.includes(searchValue) ? "" : "none";
        });
    });
}

searchResults.forEach(result => {
    result.addEventListener("click", closeSearch);
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        closeSearch();
        closeMenu();
    }
});

/* COLLECTION BROWSING CONTROLS */
const collectionCards = document.querySelectorAll(".collection-card");
const collectionPanel = document.querySelector("#collectionBrowsingPanel");
const collectionTitle = document.querySelector(".collection-browsing-title");
const collectionDescription = document.querySelector(".collection-browsing-description");
const collectionProductGrid = document.querySelector(".collection-product-grid");
const collectionBackButton = document.querySelector(".collection-back-button");
const collectionsSection = document.querySelector(".collections-section");
const collectionsHeading = document.querySelector(".collections-heading");
const collectionGrid = document.querySelector(".collection-grid");
const collectionsFooter = document.querySelector(".collections-footer");

const collectionData = {
    heritage: {
        title: "The Heritage Edit",
        description: "Timeless traditions, woven anew.",
        image: "assets/heritage-edit-image.jpg"
    },
    festive: {
        title: "The Festive Collection",
        description: "Made for moments that matter.",
        image: "assets/festive-collection-image.jpg"
    },
    silks: {
        title: "The Signature Silks",
        description: "Grace in its purest form.",
        image: "assets/signature-silk-image.jpg"
    }
};

const productImages = {
    heritage: [
        "assets/heritage/heritage-1.png",
        "assets/heritage/heritage-2.png",
        "assets/heritage/heritage-3.png",
        "assets/heritage/heritage-4.png"
    ],

    festive: [
        "assets/festive/festive-1.png",
        "assets/festive/festive-2.png",
        "assets/festive/festive-3.png",
        "assets/festive/festive-4.png"
    ],

    silks: [
        "assets/silk/silk-1.png",
        "assets/silk/silk-2.png",
        "assets/silk/silk-3.png",
        "assets/silk/silk-4.png"
    ]
};

const productNames = [
    "The Royal Weave",
    "The Timeless Drapе",
    "The Grace Edit",
    "The Art of Elegance"
];

const productDescriptions = [
    "An expression of timeless craftsmanship.",
    "Designed for unforgettable moments.",
    "A beautiful blend of tradition and grace.",
    "Crafted with care, woven with artistry."
];

collectionCards.forEach(card => {
    card.addEventListener("click", function (event) {
        event.preventDefault();

        const collectionKey = this.dataset.collection;

        const selectedImages = productImages[collectionKey];

        if (!selectedImages || !collectionPanel) return;

        collectionProductGrid.innerHTML = `
            ${[1, 2, 3, 4].map((number) => `
                <div class="collection-preview-card">
                    <div class="collection-preview-image"
                         style="background-image: url('${selectedImages[number - 1]}')">
                    </div>

                    <div class="product-card-info">
                        <span class="product-number">LOOK ${String(number).padStart(2, "0")}</span>
                        <h3>${productNames[number - 1]}</h3>
                        <p>${productDescriptions[number - 1]}</p>
                    </div>
                </div>
            `).join("")}
        `;

        collectionsHeading.style.display = "none";
        collectionGrid.style.display = "none";
        collectionsFooter.style.display = "none";

        collectionPanel.classList.add("active");
        document.body.classList.add("collection-open");

        collectionPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

if (collectionBackButton) {
    collectionBackButton.addEventListener("click", function () {
        collectionPanel.classList.remove("active");
        document.body.classList.remove("collection-open");

        collectionsHeading.style.display = "";
        collectionGrid.style.display = "";
        collectionsFooter.style.display = "";

        collectionsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}
/* OPEN SELECTED COLLECTION */

collectionCards.forEach(card => {
    card.addEventListener("click", function (event) {
        event.preventDefault();

        const collectionKey = this.dataset.collection;
        const selectedCollection = collectionData[collectionKey];

        if (!selectedCollection) return;

        collectionTitle.textContent = selectedCollection.title;
        collectionDescription.textContent = selectedCollection.description;

        collectionProductGrid.innerHTML = selectedImages.slice(0, 4).map((image, index) => `
            <div class="collection-preview-card js-reveal">
                <div class="collection-preview-image"
                     style="background-image: url('${image}')">
                </div>

                <div class="product-card-info">
                    <span class="product-number">
                        LOOK ${String(index + 1).padStart(2, "0")}
                    </span>
                    <h3>${productNames[index]}</h3>
                    <p>${productDescriptions[index]}</p>
                </div>
            </div>
        `).join("");

        const previewCards = collectionProductGrid.querySelectorAll(".collection-preview-card");

        const previewObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-revealed");
                } else {
                    entry.target.classList.remove("is-revealed");
                }
            });
        }, { threshold: 0.15 });

        previewCards.forEach(card => {
            previewObserver.observe(card);
        });

        collectionsHeading.style.display = "none";
        collectionGrid.style.display = "none";
        collectionsFooter.style.display = "none";

        collectionPanel.classList.add("active");
        document.body.classList.add("collection-open");

        collectionPanel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});