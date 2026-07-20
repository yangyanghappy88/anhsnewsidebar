"use strict";

document.addEventListener("DOMContentLoaded", () => {
    initClock();
    initNavigation();
    initCopyInvite();
    initProgressBars();
    initCounters();

    renderBootLog();
    renderTicker();
    renderStatus();
    renderVersion();
    renderYear();

    initReveal();
});

/* clock */

function initClock() {
    const clock = document.querySelector("#clock");
    if (!clock) return;

    updateClock();
    setInterval(updateClock, 1000);

    function updateClock() {
        clock.textContent = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    }
}

/* nav */

function initNavigation() {
    const links = document.querySelectorAll(".nav a");
    if (!links.length) return;

    links.forEach(link => {
        link.addEventListener("click", () => {
            links.forEach(item =>
                item.classList.toggle("active", item === link)
            );
        });
    });
}

/* copy btn */

function initCopyInvite() {
    if (typeof CONFIG === "undefined") return;

    const button = document.querySelector("#copyInviteBtn");
    if (!button) return;

    const inviteURL = CONFIG.links.join;
    const defaultText = button.textContent;

    button.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(inviteURL);

            button.textContent = CONFIG.messages?.copied || "Copied!";
            button.classList.add("glow");

            setTimeout(() => {
                button.textContent = defaultText;
                button.classList.remove("glow");
            }, 2000);
        } catch {
            window.prompt("Copy this link:", inviteURL);
        }
    });
}

/* progress */

function initProgressBars() {
    const bars = document.querySelectorAll(".bar-fill");
    if (!bars.length) return;

    bars.forEach(bar => {
        const value = Number(bar.dataset.value) || 100;

        bar.style.width = "0";

        requestAnimationFrame(() => {
            bar.style.width = `${value}%`;
        });
    });
}

/* animated */

function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;

    counters.forEach(counter => {
        const target = Number(counter.dataset.count) || 0;

        let current = 0;
        const increment = Math.max(1, target / 80);

        const timer = setInterval(() => {
            current += increment;

            if (current >= target) {
                current = target;
                clearInterval(timer);
            }

            counter.textContent = Math.floor(current);
        }, 16);
    });
}

/* animation */

function initReveal() {
    const elements = document.querySelectorAll(".fade");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("show");
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    elements.forEach(element => observer.observe(element));
}

/* boot */

function renderBootLog() {
    if (typeof CONFIG === "undefined") return;

    const log = document.querySelector("#bootLog");
    if (!log) return;

    log.innerHTML = "";

    let index = 0;

    const timer = setInterval(() => {
        if (index >= CONFIG.bootLog.length) {
            clearInterval(timer);
            return;
        }

        const line = document.createElement("p");
        line.textContent = CONFIG.bootLog[index];

        log.appendChild(line);
        log.scrollTop = log.scrollHeight;

        index++;
    }, CONFIG.bootDelay);
}

/* ticker */

function renderTicker() {
    if (typeof CONFIG === "undefined") return;

    const track = document.querySelector(".ticker-track");
    if (!track) return;

    track.innerHTML = "";

    [...CONFIG.ticker, ...CONFIG.ticker].forEach(text => {
        const item = document.createElement("span");

        item.className = "ticker-item";
        item.textContent = text;

        track.appendChild(item);
    });
}

/* stat */

function renderStatus() {
    if (typeof CONFIG === "undefined") return;

    document.querySelectorAll("[data-status]").forEach(element => {
        const key = element.dataset.status;

        if (key in CONFIG.status) {
            element.textContent = CONFIG.status[key];
        }
    });
}

/* ver */

function renderVersion() {
    if (typeof CONFIG === "undefined") return;

    document.querySelectorAll("[data-version]").forEach(element => {
        element.textContent = CONFIG.version;
    });
}

/* year */

function renderYear() {
    const year = new Date().getFullYear();

    document.querySelectorAll("[data-year]").forEach(element => {
        element.textContent = year;
    });
}