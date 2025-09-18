// Sync sliders with text
const noiseSlider = document.getElementById("noise");
const noiseValue = document.getElementById("noise-value");
noiseSlider.oninput = () => (noiseValue.textContent = noiseSlider.value);

const samplesSlider = document.getElementById("samples");
const samplesValue = document.getElementById("samples-value");
samplesSlider.oninput = () => (samplesValue.textContent = samplesSlider.value);

// Hidden layers logic
const layersContainer = document.getElementById("layers-container");
const addLayerBtn = document.getElementById("add-layer");
const removeLayerBtn = document.getElementById("remove-layer");

let layerCount = 0;

function createLayerElement(index) {
  const div = document.createElement("div");
  div.className = "layer-row border rounded p-2";
  div.innerHTML = `
          <label>Layer ${index + 1}</label>
          <input type="number" class="form-control" value="4" min="1" placeholder="Neurons">
          <select class="form-select">
            <option value="relu">ReLU</option>
            <option value="sigmoid">Sigmoid</option>
            <option value="tanh">Tanh</option>
            <option value="linear">Linear</option>
          </select>
        `;
  return div;
}

addLayerBtn.addEventListener("click", () => {
  const newLayer = createLayerElement(layerCount);
  layersContainer.appendChild(newLayer);
  layerCount++;
});

removeLayerBtn.addEventListener("click", () => {
  if (layerCount > 0) {
    layersContainer.removeChild(layersContainer.lastChild);
    layerCount--;
  }
});
let X = [];
let Y = [];
let colors = [];
const plotDiv = document.getElementById("output-plot");
// Placeholder Plotly graph
async function load() {
  try {
    const response = await fetch("/generate/circles");

    const result = await response.json();
    X = result.X.map((p) => p[0]);
    Y = result.X.map((p) => p[1]);
    colors = result.y;
    await Plotly.newPlot(
      "output-plot",
      [
        {
          x: X,
          y: Y,
          mode: "markers",
          type: "scatter",
          marker: { color: colors, colorscale: "Viridis" },
        },
      ],
      {
        margin: { l: 40, r: 20, t: 30, b: 40 },
        autosize: true,
      },
      {
        displayModeBar: true,
        displaylogo: false,
        responsive: true,
      }
    );

    plotDiv.on("plotly_click", function (data) {
      const x = data.points[0].x;
      const y = data.points[0].y;

      Plotly.extendTraces(plotDiv, { x: [[x]], y: [[y]] }, [0]);
    });
  } catch (err) {
    alert(err || "Network error");
  }
}
load();
