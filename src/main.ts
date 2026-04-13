import { series } from "./data.js";
import { Serie } from "./Serie.js";

function renderSeriesInTable(series: Serie[]): void {
    const tableBody: HTMLElement | null = document.getElementById("series-tbody");

    if (!tableBody) return;

    series.forEach((serie) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${serie.id}</td>
            <td>${serie.name}</td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>
        `;

        tableBody.appendChild(row);
    });
}

renderSeriesInTable(series);