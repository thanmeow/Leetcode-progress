let myChart = null;

async function getData() {
    const usernameInput = document.getElementById("username");
    const username = usernameInput.value.trim();
    
    if (!username) {
        alert("Please enter a LeetCode username");
        return;
    }

    try {
        // 1. Fetch data from your local Node.js proxy
        const response = await fetch("http://localhost:3000/get-stats", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: username })
        });

        const result = await response.json();

        // Check if the user actually exists in LeetCode's database
        if (!result.data || !result.data.matchedUser) {
            alert("User not found! Please check the spelling.");
            return;
        }

        // 2. Extract Data
        const stats = result.data.matchedUser.submitStats.acSubmissionNum;
        const submissions = result.data.recentSubmissionList;

        // 3. Update the Stat Cards
        const total = stats.find(s => s.difficulty === "All").count;
        const easy = stats.find(s => s.difficulty === "Easy").count;
        const medium = stats.find(s => s.difficulty === "Medium").count;
        const hard = stats.find(s => s.difficulty === "Hard").count;

        document.getElementById("total").innerText = total;
        document.getElementById("easy").innerText = easy;
        document.getElementById("medium").innerText = medium;
        document.getElementById("hard").innerText = hard;

        // 4. Update the Visualization (Doughnut Chart)
        renderChart(easy, medium, hard);

        // 5. Update the Recent Submissions List
        displaySubmissions(submissions);

    } catch (error) {
        console.error("Fetch Error:", error);
        alert("System Error: Ensure 'node server.js' is running in your terminal.");
    }
}

function renderChart(e, m, h) {
    const ctx = document.getElementById('difficultyChart').getContext('2d');
    
    // If a chart already exists, destroy it before creating a new one
    if (myChart) {
        myChart.destroy();
    }

    myChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Easy', 'Medium', 'Hard'],
            datasets: [{
                data: [e, m, h],
                backgroundColor: ['#22c55e', '#f59e0b', '#ef4444'],
                hoverOffset: 10,
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        padding: 20,
                        font: { family: 'Inter, sans-serif', size: 12 }
                    }
                }
            }
        }
    });
}

function displaySubmissions(subs) {
    const listContainer = document.getElementById("submissions-list");
    listContainer.innerHTML = ""; // Clear the "No activity" message

    if (!subs || subs.length === 0) {
        listContainer.innerHTML = '<p class="muted">No recent submissions found for this user.</p>';
        return;
    }

    subs.forEach(sub => {
        // Convert timestamp to readable date
        const date = new Date(sub.time * 1000).toLocaleDateString(undefined, {
            month: 'short',
            day: 'numeric'
        });
        
        const isAccepted = sub.statusDisplay === "Accepted";
        const statusClass = isAccepted ? "accepted" : "wrong";
        
        const item = document.createElement("div");
        item.className = "submission-item";
        item.innerHTML = `
            <div>
                <div class="sub-title">${sub.title}</div>
                <div class="sub-info">${sub.lang} • ${date}</div>
            </div>
            <span class="status ${statusClass}">${sub.statusDisplay}</span>
        `;
        listContainer.appendChild(item);
    });
}