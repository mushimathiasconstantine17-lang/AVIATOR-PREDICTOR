

let history = [];

try {
    history = JSON.parse(
        localStorage.getItem("aviatorHistory") || "[]"
    );

    if (!Array.isArray(history)) history = [];

    history = history.filter(
        value => Number.isFinite(value) && value >= 1
    );
} catch {
    history = [];
}

function saveHistory() {
    localStorage.setItem(
        "aviatorHistory",
        JSON.stringify(history)
    );
}

function addResult() {
    const input = document.getElementById("multiplier");
    const value = Number(input.value);

    if (!Number.isFinite(value) || value < 1) {
        alert("Enter a valid multiplier of 1.00 or higher");
        return;
    }

    history.push(value);
    saveHistory();

    input.value = "";
    updateDashboard();
}

function updateDashboard() {
    const total = history.length;

    document.getElementById("total").textContent = total;

    if (total === 0) {
        document.getElementById("average").textContent = "0.00x";
        document.getElementById("highest").textContent = "0.00x";
        document.getElementById("lowest").textContent = "0.00x";
        document.getElementById("result").textContent =
            "Waiting for data...";
        document.getElementById("history").innerHTML = "";
        return;
    }

    const average = history.reduce((a, b) => a + b, 0) / total;
    const highest = Math.max(...history);
    const lowest = Math.min(...history);

    document.getElementById("average").textContent =
        average.toFixed(2) + "x";

    document.getElementById("highest").textContent =
        highest.toFixed(2) + "x";

    document.getElementById("lowest").textContent =
        lowest.toFixed(2) + "x";

    document.getElementById("result").textContent =
        "Historical average: " + average.toFixed(2) + "x";

    document.getElementById("history").innerHTML = "";

    history.slice().reverse().forEach(value => {
        const li = document.createElement("li");
        li.textContent = value.toFixed(2) + "x";
        document.getElementById("history").appendChild(li);
    });
}

function clearHistory() {
    if (!confirm("Clear all saved results?")) return;

    history = [];
    saveHistory();
    updateDashboard();
}

    const low = history.filter(value => value < 2).length;
    const medium = history.filter(
        value => value >= 2 && value < 10
    ).length;
    const high = history.filter(value => value >= 10).length;

    document.getElementById("low").textContent = low;
    document.getElementById("medium").textContent = medium;
    document.getElementById("high").textContent = high;

updateDashboard();
function analyzeTrend() {
    if (history.length < 5) {
        return "Add at least 5 results for analysis.";
    }

    const recent = history.slice(-5);
    const average = recent.reduce((a, b) => a + b, 0) / recent.length;

    if (average < 2) {
        return "Recent results are mostly low.";
    } else if (average < 5) {
        return "Recent results show a moderate average.";
    } else {
        return "Recent results show a high average.";
    }
}
