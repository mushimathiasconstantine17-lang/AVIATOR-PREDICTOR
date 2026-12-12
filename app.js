
let history = [];

try {
    history = JSON.parse(
        localStorage.getItem("aviatorHistory") || "[]"
    );

    if (!Array.isArray(history)) history = [];
} catch {
    history = [];
}

function addResult() {
    const input = document.getElementById("multiplier");
    const value = Number(input.value);

    if (!input.value.trim() || !Number.isFinite(value) || value < 1) {
        alert("Enter a valid multiplier!");
        return;
    }

    history.unshift(value);

    localStorage.setItem(
        "aviatorHistory",
        JSON.stringify(history)
    );

    input.value = "";
    displayResults();
}

function displayResults() {
    const list = document.getElementById("history");
    const result = document.getElementById("result");

    if (!list || !result) {
        console.error("HTML elements not found!");
        return;
    }

    list.innerHTML = "";

    history.forEach(value => {
        const item = document.createElement("li");
        item.textContent = value.toFixed(2) + "x";
        list.appendChild(item);
    });

    const total = history.length;

    const average = total
        ? history.reduce((sum, value) => sum + value, 0) / total
        : 0;

    const highest = total ? Math.max(...history) : 0;
    const lowest = total ? Math.min(...history) : 0;

    result.textContent = total
        ? `Rounds: ${total} | Average: ${average.toFixed(2)}x`
        : "Waiting for data...";

    const rounds = document.getElementById("totalRounds");
    const avg = document.getElementById("average");
    const high = document.getElementById("highest");
    const low = document.getElementById("lowest");

    if (rounds) rounds.textContent = total;
    if (avg) avg.textContent = average.toFixed(2) + "x";
    if (high) high.textContent = highest.toFixed(2) + "x";
    if (low) low.textContent = lowest.toFixed(2) + "x";
}

function clearHistory() {
    if (!confirm("Clear all history?")) return;

    history = [];
    localStorage.removeItem("aviatorHistory");
    displayResults();
}

window.addResult = addResult;
window.clearHistory = clearHistory;

document.addEventListener("DOMContentLoaded", displayResults);
