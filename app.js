// Global Application Functional Architecture State
let appState = {
    selectedService: "TAPER FADE",
    selectedPrice: 5,
    selectedDuration: 20,
    selectedTimeSlot: "10:00 AM",
    countdownSeconds: 2535, // 42 mins 15 secs
    timerInterval: null,
    adminSecondsRemaining: 625 // 10 mins 25 secs
};

// Precision Screen Navigator Engine
function navigateTo(screenId) {
    document.querySelectorAll('.screen').forEach(scr => scr.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) {
        target.classList.add('active');
    }

    // Status indicator bar canvas colour dynamic tuning
    const statusBar = document.getElementById('status-bar');
    const homeIndicator = document.getElementById('home-indicator');
    if (screenId === 'scr-splash') {
        statusBar.classList.add('dark-mode');
        homeIndicator.classList.add('white-line');
    } else {
        statusBar.classList.remove('dark-mode');
        homeIndicator.classList.remove('white-line');
    }

    // Initialize Background Timers contextually
    if (screenId === 'scr-queue-track') {
        startQueueCountdown();
    } else if (screenId === 'scr-admin-monitor') {
        startAdminDonutCountdown();
    }
}

function handleAuthentication(e) {
    e.preventDefault();
    navigateTo('scr-home');
}

function toggleServiceSelection(element, serviceName, price, duration) {
    document.querySelectorAll('.service-list-item').forEach(item => item.classList.remove('active-item'));
    element.classList.add('active-item');
    appState.selectedService = serviceName;
    appState.selectedPrice = price;
    appState.selectedDuration = duration;
}

function selectTimeSlot(element, slotTime) {
    document.querySelectorAll('.time-slot-btn').forEach(btn => btn.classList.remove('selected'));
    element.classList.add('selected');
    appState.selectedTimeSlot = slotTime;
}

// Live Clock Engine for User Tracking Canvas
function startQueueCountdown() {
    if (appState.timerInterval) clearInterval(appState.timerInterval);
    const timerLabel = document.getElementById('tracker-timer');

    appState.timerInterval = setInterval(() => {
        if (appState.countdownSeconds <= 0) {
            clearInterval(appState.timerInterval);
            timerLabel.innerText = "00:00:00";
            return;
        }
        appState.countdownSeconds--;
        let hrs = Math.floor(appState.countdownSeconds / 3600);
        let mins = Math.floor((appState.countdownSeconds % 3600) / 60);
        let secs = appState.countdownSeconds % 60;
        timerLabel.innerText = 
            `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }, 1000);
}

// Admin Walk-In workflow engine
function addWalkInClient() {
    const nameInput = document.getElementById('adm-name').value;
    const serviceInput = document.getElementById('adm-service').value;
    
    if(!nameInput || serviceInput === "Select service") {
        alert("Please fill in client details completely.");
        return;
    }

    document.getElementById('adm-display-name').innerText = nameInput;
    document.getElementById('adm-display-service').innerText = `● ${serviceInput}`;
    navigateTo('scr-admin-monitor');
}

function startAdminDonutCountdown() {
    const clockDisplay = document.getElementById('admin-donut-clock');
    const interval = setInterval(() => {
        if (appState.adminSecondsRemaining <= 0) {
            clearInterval(interval);
            return;
        }
        appState.adminSecondsRemaining--;
        let m = Math.floor(appState.adminSecondsRemaining / 60);
        let s = appState.adminSecondsRemaining % 60;
        clockDisplay.innerText = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }, 1000);
}

function delayAdminSession() {
    appState.adminSecondsRemaining += 600; // Increment countdown matrix with 10 mins
    alert("Session delayed by 10 minutes.");
}

function finishAdminSession() {
    alert("Client session successfully marked completed!");
    navigateTo('scr-home');
}

function cancelCurrentBooking() {
    if (confirm("Are you sure you want to cancel your current booking selection slot?")) {
        alert("Booking cancelled successfully.");
        navigateTo('scr-home');
    }
}

// Append this mock dataset inside your appState or at the top level scope
let mockQueueData = [
    { id: 1, name: "John M.", service: "Taper Fade", status: "In Progress" },
    { id: 2, name: "Lisa T.", service: "Classic Fade", status: "Waiting" },
    { id: 3, name: "Kelvin N.", service: "Brush Cut", status: "Waiting" },
    { id: 4, name: "Pride Banda (You)", service: "Taper Fade", status: "Waiting" }
];

// Extend your existing navigateTo logic block to include these initializers:
const originalNavigateTo = navigateTo;
navigateTo = function(screenId) {
    originalNavigateTo(screenId);
    
    if (screenId === 'scr-admin-dashboard') {
        renderAdminDashboardQueue();
    }
};

function renderAdminDashboardQueue() {
    const container = document.getElementById('admin-queue-list');
    if (!container) return;
    container.innerHTML = "";

    mockQueueData.forEach((client) => {
        const itemHtml = `
            <div class="admin-queue-card">
                <div>
                    <strong style="font-size: 14px;">#${client.id} - ${client.name}</strong>
                    <p style="font-size:12px; color:var(--text-muted);">${client.service} • <span style="color:${client.status === 'In Progress' ? 'var(--success)' : 'var(--text-muted)'}">${client.status}</span></p>
                </div>
                ${client.status === 'Waiting' ? `<button class="btn-serve-now" onclick="serveClientFromDashboard('${client.name}', '${client.service}')">Serve</button>` : ''}
            </div>
        `;
        container.innerHTML += itemHtml;
    });
}

function serveClientFromDashboard(name, service) {
    document.getElementById('adm-display-name').innerText = name;
    document.getElementById('adm-display-service').innerText = `● ${service}`;
    appState.adminSecondsRemaining = 1200; // Reset timer payload to 20 minutes
    navigateTo('scr-admin-monitor');
}