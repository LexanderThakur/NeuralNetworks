// const socket = new WebSocket("ws://127.0.0.1:8000/ws/boundary/");

// socket.onopen = () => {
//   console.log("WebSocket connected");

//   // Send training data as array of points
//   const dataPoints = X.map((x, i) => [x, Y[i]]);
//   const target = colors.map((c) => [c]);

//   socket.send(JSON.stringify({ X: dataPoints, y: target }));
// };

// socket.onmessage = (event) => {
//   const data = JSON.parse(event.data);
//   console.log("Epoch:", data.epoch, "Loss:", data.loss);

//   // If you also want to update Plotly dynamically with a boundary,
//   // you can implement a separate endpoint that returns the contour
//   // as JSON, or modify your consumer to send a Plotly-compatible figure.
// };

async function plot_boundary() {
  try {
    const response = await fetch("/boundry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        X1: X,
        X2: Y,
        y: colors,
      }),
    });

    const result = await response.json();

    const fig = result.fig;
    const layout = {
      margin: { l: 40, r: 20, t: 30, b: 40 },
      autosize: true,
    };
    const config = {
      displayModeBar: true,
      displaylogo: false,
      responsive: true,
    };
    Plotly.react("output-plot", fig.data, layout, config);
    // Plotly.newPlot("output-plot", fig.data, fig.layout);
    console.log("result recieved");
  } catch (err) {
    console.log("network err");
  }
}
