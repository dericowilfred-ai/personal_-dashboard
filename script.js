// Configuration
const userName = "Derick!";

function updateDashboard() {
    const now = new Date();
    
    // 1. Handle the Clock
    let hours = now.getHours();
    let minutes = now.getMinutes();
    
    // Ensure two digits (e.g., "09" instead of "9")
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    
    document.getElementById('clock').textContent = `${formattedHours}:${formattedMinutes}`;

    // 2. Handle the Greeting
    let greeting = "";
    if (hours < 12) {
        greeting = "Good Morning";
    } else if (hours < 18) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }
    
    document.getElementById('greeting').textContent = `${greeting}, ${userName}`;
}

// 3. Handle Search (Pressing Enter)
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && searchInput.value.trim() !== "") {
            const query = encodeURIComponent(searchInput.value);
            window.location.href = `https://www.google.com/search?q=${query}`;
        }
    });
}

// Initialize
setInterval(updateDashboard, 1000);
updateDashboard();