
function updateTrendAnalysis() {
    const display = document.getElementById("trendAnalysis");

    if (!display) return;

    if (history.length < 2) {
        display.textContent = "Waiting for more results...";
        return;
    }

    const recent = history.slice(-5);

    const average = recent.reduce(
        (a, b) => a + b, 0
    ) / recent.length;

    let trend = "Normal activity";

    if (average >= 3) {
        trend = "High multiplier activity";
    } else if (average < 1.5) {
        trend = "Low multiplier activity";
    }

    display.textContent =
        "Recent average: " +
        average.toFixed(2) +
        "x | Trend: " + trend;
}
