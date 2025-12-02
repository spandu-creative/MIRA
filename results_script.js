document.addEventListener('DOMContentLoaded', () => {
    // Load initial data visualization
    fetchResults();
});

// A function to simulate fetching data from a MIRA API backend
function fetchResults() {
    console.log("MIRA RPA checking backend for new results...");
    
    // In a real app, this would be a 'fetch()' call to an API endpoint.
    // We simulate data with a timeout here.
    setTimeout(() => {
        const mockResults = [
            { id: 1, testName: 'Comprehensive Metabolic Panel', date: '2025-11-28', status: 'normal', result: 'All values within normal range.' },
            { id: 2, testName: 'COVID-19 PCR Test', date: '2025-11-29', status: 'critical', result: 'Detected. Positive Result.' },
        ];
        displayResults(mockResults);
        checkForUnacknowledged(mockResults);
    }, 1000);
}

function displayResults(results) {
    const resultsList = document.getElementById('results-list');
    resultsList.innerHTML = ''; // Clear existing
    results.forEach(result => {
        const card = document.createElement('div');
        card.classList.add('result-card', result.status);
        card.innerHTML = `
            <span class="status-badge ${result.status}">${result.status.toUpperCase()}</span>
            <h3>${result.testName}</h3>
            <p><strong>Date:</strong> ${result.date}</p>
            <p>${result.result}</p>
        `;
        resultsList.appendChild(card);
    });
}

// The core "Notification Management" logic
function checkForUnacknowledged(results) {
    const criticalResults = results.filter(r => r.status === 'critical');
    
    // This logic simulates MIRA determining if a notification is needed
    if (criticalResults.length > 0 && !sessionStorage.getItem('resultsAcknowledged')) {
        showAcknowledgmentModal();
        // A real MIRA system would log this interaction on the server side
        console.log("MIRA Triggered Notification: User must acknowledge critical results.");
    }
}

function showAcknowledgmentModal() {
    document.getElementById('acknowledgment-modal').classList.remove('hidden');
}

function acknowledgeResults() {
    // When the user clicks the button
    sessionStorage.setItem('resultsAcknowledged', 'true'); // Store in session to prevent repeat notification on this visit
    document.getElementById('acknowledgment-modal').classList.add('hidden');
    alert("Results acknowledged. This interaction has been logged in your patient record (via MIRA backend simulation).");
}

function resetSession() {
    // Helper function to test the notification trigger again if needed
    sessionStorage.removeItem('resultsAcknowledged');
    alert("Session cleared. Refresh the page to see the modal reappear.");
}
