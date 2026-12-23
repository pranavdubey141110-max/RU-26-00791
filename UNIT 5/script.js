const hero = document.querySelector(".hero");
const loadStatus = document.querySelector("#load-status");

function createTextElement(tagName, className, text) {
    const element = document.createElement(tagName);
    element.className = className;
    element.textContent = text;
    return element;
}

function renderPortfolio(profile) {
    document.title = `Portfolio | ${profile.name}`;
    document.querySelector("#brand-name").textContent = profile.name;
    document.querySelector("#hero-name").textContent = profile.name;
    document.querySelector("#hero-role").textContent = profile.role;
    document.querySelector("#hero-summary").textContent = profile.tagline;
    document.querySelector("#about-copy").textContent = profile.about;

    const interestList = document.querySelector("#interest-list");
    interestList.replaceChildren(...profile.interests.map((interest) =>
        createTextElement("span", "interest-tag", interest)
    ));

    const educationList = document.querySelector("#education-list");
    educationList.replaceChildren(...profile.education.map((item, index) => {
        const card = document.createElement("article");
        card.className = "education-card";
        card.append(
            createTextElement("span", "education-number", `0${index + 1}`),
            createTextElement("h3", "", item.program),
            createTextElement("p", "", item.status)
        );
        return card;
    }));

    const skillsGrid = document.querySelector("#skills-grid");
    skillsGrid.replaceChildren(...profile.skillGroups.map((group) => {
        const card = document.createElement("article");
        card.className = "skill-card";
        card.append(createTextElement("h3", "", group.name));

        const tags = document.createElement("div");
        tags.className = "skill-tags";
        tags.replaceChildren(...group.skills.map((skill) =>
            createTextElement("span", "skill-tag", skill)
        ));
        card.append(tags);
        return card;
    }));

    const emailLink = document.querySelector("#contact-email");
    emailLink.href = `mailto:${profile.email}`;
    emailLink.querySelector(".contact-email").textContent = profile.email;
    hero.setAttribute("aria-busy", "false");
    setupScrollReveals();
}

function setupScrollReveals() {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
        return;
    }

    const revealTargets = document.querySelectorAll(
        ".hero-copy, .hero-art, .hero-index, .section-heading, .about-copy, .interests-block, .education-card, .skill-card, .contact-section"
    );

    const observer = new IntersectionObserver((entries, activeObserver) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                activeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.14,
        rootMargin: "0px 0px -30px 0px"
    });

    revealTargets.forEach((target) => {
        const siblingIndex = Array.from(target.parentElement.children).indexOf(target);
        target.style.setProperty("--reveal-delay", `${Math.min(siblingIndex * 90, 270)}ms`);
        target.classList.add("reveal-on-scroll");
        observer.observe(target);
    });
}

async function loadPortfolio() {
    try {
        const response = await fetch("portfolio.json");
        if (!response.ok) {
            throw new Error(`Portfolio data request failed with status ${response.status}.`);
        }

        const profile = await response.json();
        renderPortfolio(profile);
    } catch (error) {
        console.error("Unable to load portfolio data.", error);
        hero.setAttribute("aria-busy", "false");
        loadStatus.hidden = false;
        loadStatus.textContent = "Portfolio details could not load. Run this page through a local web server so it can access portfolio.json.";
        setupScrollReveals();
    }
}

loadPortfolio();
