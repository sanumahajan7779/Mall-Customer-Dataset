
// Simple dataset: [Annual Income, Spending Score]
const customers = [
  [15, 39], [16, 81], [17, 6], [18, 77], [19, 40],
  [20, 76], [21, 6], [22, 94], [23, 15], [24, 73],
  [25, 36], [26, 20], [27, 85], [28, 14], [29, 82],
  [30, 17], [31, 73], [32, 35], [33, 97], [34, 69]
];

// K-Means function
function kMeans(data, k = 3, maxIter = 100) {
  // Randomly initialize centroids
  let centroids = data.slice(0, k);
  let clusters = new Array(data.length);

  for (let iter = 0; iter < maxIter; iter++) {
    // Assign points to nearest centroid
    for (let i = 0; i < data.length; i++) {
      let distances = centroids.map(c => Math.hypot(data[i][0]-c[0], data[i][1]-c[1]));
      clusters[i] = distances.indexOf(Math.min(...distances));
    }

    // Update centroids
    let newCentroids = Array(k).fill().map(() => [0,0,0]);
    for (let i = 0; i < data.length; i++) {
      newCentroids[clusters[i]][0] += data[i][0];
      newCentroids[clusters[i]][1] += data[i][1];
      newCentroids[clusters[i]][2] += 1;
    }
    centroids = newCentroids.map(c => c[2] ? [c[0]/c[2], c[1]/c[2]] : [0,0]);
  }

  return {clusters, centroids};
}

// Draw chart
let chart;
function drawClusters(result) {
  const colors = ["#e74c3c", "#27ae60", "#2980b9", "#f1c40f", "#8e44ad"];
  const datasets = result.centroids.map((_, i) => ({
    label: `Cluster ${i+1}`,
    data: customers.filter((_, idx) => result.clusters[idx] === i)
                   .map(c => ({x: c[0], y: c[1]})),
    backgroundColor: colors[i],
    pointRadius: 6
  }));

  if (chart) chart.destroy();
  chart = new Chart(document.getElementById("clusterChart"), {
    type: 'scatter',
    data: { datasets },
    options: {
      scales: {
        x: { title: { display: true, text: "Annual Income (k$)" } },
        y: { title: { display: true, text: "Spending Score" } }
      }
    }
  });
}

// Run on button click
document.getElementById("runBtn").addEventListener("click", () => {
  const result = kMeans(customers, 3);
  drawClusters(result);
});
