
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
    const total = history.length;

    const prediction = document.getElementById("prediction");
    const confidence = document.getElementById("confidence");

    const averageElement = document.getElementById("average");
    const totalElement = document.getElementById("total");
    const highestElement = document.getElementById("highest");
    const lowestElement = document.getElementById("lowest");

    const list = document.getElementById("history");

    list.innerHTML = "";

    if (total === 0) {
        prediction.textContent = "Waiting for data...";
        confidence.textContent = "Add results to begin analysis";
        list.innerHTML = "<li>No results yet</li>";
        
        totalElement.textContent = "0";
        averageElement.textContent = "0.00x";
        highestElement.textContent = "0.00x";
        lowestElement.textContent = "0.00x";
        return;
    }

    const sum = history.reduce((a, b) => a + b, 0);
    const average = sum / total;
    const highest = Math.max(...history);
    const lowest = Math.min(...history);

    totalElement.textContent = total;
    averageElement.textContent = average.toFixed(2) + "x";
    highestElement.textContent = highest.toFixed(2) + "x";
    lowestElement.textContent = lowest.toFixed(2) + "x";

    history.forEach(value => {
        const item = document.createElement("li");
        item.textContent = value.toFixed(2) + "x";
        list.appendChild(item);
    });

    prediction.textContent = "Analysis Updated";
    confidence.textContent =
        "Historical average: " + average.toFixed(2) + "x";
}

function clearHistory() {
    if (!confirm("Are you sure you want to clear history?")) {
        return;
    }

    history = [];
    localStorage.removeItem("aviatorHistory");
    displayResults();
}

document.getElementById("addBtn")
    .addEventListener("click", addResult);

document.getElementById("clearBtn")
    .addEventListener("click", clearHistory);

displayResults();
