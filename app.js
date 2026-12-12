
let history = [];

// Load saved history
function loadHistory() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("aviatorHistory") || "[]"
        );

        history = Array.isArray(saved)
            ? saved.filter(v =>
                typeof v === "number" &&
                Number.isFinite(v) &&
                v >= 1
            )
            : [];
    } catch (error) {
        history = [];
    }
}

// Save history
function saveHistory() {
    try {
        localStorage.setItem(
            "aviatorHistory",
            JSON.stringify(history)
        );
    } catch (error) {
        alert("Unable to save history on this device.");
    }
}

// Add new multiplier
function addResult() {
    const input = document.getElementById("multiplier");
    const value = Number(input.value);

    if (
        input.value.trim() === "" ||
        !Number.isFinite(value) ||
        value < 1
    ) {
        alert("Enter a valid multiplier!");
        return;
    }

    history.unshift(value);

    saveHistory();

    input.value = "";
    displayResults();
}

// Display statistics and history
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

        totalElement.textContent = "0";
        averageElement.textContent = "0.00x";
        highestElement.textContent = "0.00x";
        lowestElement.textContent = "0.00x";

        list.innerHTML = "<li>No results yet</li>";

        drawGraph();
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

    drawGraph();
}

// Draw multiplier trend graph
function drawGraph() {
    const canvas = document.getElementById("multiplierChart");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.clientWidth || 300;
    const height = 220;
    const dpr = window.devicePixelRatio || 1;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    if (history.length === 0) {
        ctx.fillStyle = "#999";
        ctx.font = "14px Arial";
        ctx.fillText("Waiting for data...", 15, 35);
        return;
    }

    const data = history.slice(0, 20).reverse();
    const max = Math.max(5, ...data);
    const padding = 30;
    const graphWidth = width - padding * 2;
    const graphHeight = height - padding * 2;

    // Grid
    ctx.strokeStyle = "#354052";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 4; i++) {
        const y = padding + (graphHeight / 4) * i;

        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }

    // Multiplier line
    ctx.strokeStyle = "#ff3344";
    ctx.lineWidth = 2;
    ctx.beginPath();

    data.forEach((value, index) => {
        const x = data.length === 1
            ? width / 2
            : padding + (graphWidth / (data.length - 1)) * index;

        const y = height - padding -
            (value / max) * graphHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Points
    data.forEach((value, index) => {
        const x = data.length === 1
            ? width / 2
            : padding + (graphWidth / (data.length - 1)) * index;

        const y = height - padding -
            (value / max) * graphHeight;

        ctx.fillStyle = "#ffcc00";
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
    });
}

// Clear history
function clearHistory() {
    if (!confirm("Are you sure you want to clear history?")) {
        return;
    }

    history = [];
    localStorage.removeItem("aviatorHistory");

    displayResults();
}

// Connect buttons
document.getElementById("addBtn")
    .addEventListener("click", addResult);

document.getElementById("clearBtn")
    .addEventListener("click", clearHistory);

// Enter key support
document.getElementById("multiplier")
    .addEventListener("keydown", event => {
        if (event.key === "Enter") {
            addResult();
        }
    });

// Start application
loadHistory();
displayResults();

window.addEventListener("resize", drawGraph);
