
let history = JSON.parse(
    localStorage.getItem("aviatorHistory") || "[]"
);

function addResult() {
    const input = document.getElementById("multiplier");
    const value = Number(input.value);

    if (!Number.isFinite(value) || value < 1) {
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

    list.innerHTML = "";

    history.forEach((value) => {
        const item = document.createElement("li");
        item.textContent = value.toFixed(2) + "x";
        list.appendChild(item);
    });

    if (history.length === 0) {
        result.textContent = "Waiting for data...";
        return;
    }

    const average = history.reduce(
        (sum, value) => sum + value, 0
    ) / history.length;

    result.textContent =
        "Rounds: " + history.length +
        " | Average: " + average.toFixed(2) + "x";
}

displayResults();
