async function uploadAudio() {
    const fileInput = document.getElementById('audioUpload');
    const loading = document.getElementById('loading');
    const resultsTable = document.getElementById('resultsTable');
    
    if (fileInput.files.length === 0) {
        alert("Please select an audio file first.");
        return;
    }

    const formData = new FormData();
    formData.append('file', fileInput.files[0]);

    loading.style.display = 'block';

    try {
        const response = await fetch('/upload', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            renderChart(data);
            renderTable(data);
        } else {
            alert("Error: " + data.error);
        }
    } catch (error) {
        console.error("Upload failed:", error);
    } finally {
        loading.style.display = 'none';
    }
}

function renderChart(data) {
    const ctx = document.getElementById('emotionChart').getContext('2d');
    
    // Check if a chart already exists, if so, destroy it to prevent overlap
    if (window.myChart) {
        window.myChart.destroy();
    }

    const labels = data.map(item => item.start_time);
    const scores = data.map(item => item.score);
    const emotions = data.map(item => item.emotion);

    window.myChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Confidence Score',
                data: scores,
                borderColor: '#4e73df',
                backgroundColor: 'rgba(78, 115, 223, 0.1)',
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            plugins: {
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return `Emotion: ${emotions[context.dataIndex]} (${context.raw})`;
                        }
                    }
                }
            },
            scales: {
                y: { beginAtZero: true, max: 1 }
            }
        }
    });
}

function renderTable(data) {
    const resultsTable = document.getElementById('resultsTable');
    let html = '<h3>Emotion Timeline Breakdown</h3><table><tr><th>Time</th><th>Emotion</th><th>Confidence</th></tr>';
    
    data.forEach(item => {
        html += `<tr>
            <td>${item.start_time} - ${item.end_time}</td>
            <td><strong>${item.emotion}</strong></td>
            <td>${(item.score * 100).toFixed(0)}%</td>
        </tr>`;
    });
    
    html += '</table>';
    resultsTable.innerHTML = html;
}