// Backend Queue Array State for the Shop Window
let shopQueue = [
    { name: "Lisa T.", service: "Classic Fade", duration: 20 },
    { name: "Kelvin N.", service: "Brush Cut", duration: 15 },
    { name: "Pride Banda", service: "Taper Fade", duration: 20 }
];

let activeTimer = null;
let activeSecondsLeft = 625; // 10 minutes 25 seconds default starting tick data

function navigateToBarber(screenId) {
    document.querySelectorAll('.screen').forEach(scr => scr.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');

    if (screenId === 'scr-barber-dashboard') {
        renderBarberLiveQueue();
        runActiveSessionClock();
    }
}

function handleBarberAuth(event) {
    event.preventDefault();
    navigateToBarber('scr-barber-dashboard');
}

function renderBarberLiveQueue() {
    const container = document.getElementById('live-barber-queue-stack');
    const waitingCount = document.getElementById('dash-waiting-count');
    const backlogTime = document.getElementById('dash-backlog-time');
    
    if(!container) return;
    container.innerHTML = "";

    let totalMinutesBacklog = 0;
    waitingCount.innerText = shopQueue.length;

    if (shopQueue.length === 0) {
        container.innerHTML = `<p style="text-align:center; font-size:13px; color:var(--text-muted); padding:20px;">No clients waiting in line.</p>`;
        backlogTime.innerText = "0m";
        return;
    }

    shopQueue.forEach((client, index) => {
        totalMinutesBacklog += client.duration;
        container.innerHTML += `
            <div class="barber-queue-row">
                <div>
                    <strong style="font-size:14px;">#${index + 1} - ${client.name}</strong>
                    <p style="font-size:12px; color:var(--text-muted);">${client.service} (${client.duration}m)</p>
                </div>
                <div class="row-actions">
                    <button class="btn-row-action serve" onclick="serveNextClient(${index})">Serve</button>
                    <button class="btn-row-action no-show" onclick="removeClientFromQueue(${index})">X</button>
                </div>
            </div>
        `;
    });

    backlogTime.innerText = `${totalMinutesBacklog}m`;
}

function runActiveSessionClock() {
    if (activeTimer) clearInterval(activeTimer);
    const clockView = document.getElementById('active-session-timer');

    activeTimer = setInterval(() => {
        if (activeSecondsLeft <= 0) {
            clearInterval(activeTimer);
            clockView.innerText = "00:00";
            return;
        }
        activeSecondsLeft--;
        let mins = Math.floor(activeSecondsLeft / 60);
        let secs = activeSecondsLeft % 60;
        clockView.innerText = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }, 1000);
}

function serveNextClient(index) {
    const nextClient = shopQueue[index];
    
    // Set active values
    document.getElementById('active-client-name').innerText = nextClient.name;
    document.getElementById('active-client-service').innerText = nextClient.service;
    
    // Reset active timer to new client specs
    activeSecondsLeft = nextClient.duration * 60;
    
    // Remove clean tracking out of array stack & refresh
    shopQueue.splice(index, 1);
    renderBarberLiveQueue();
    runActiveSessionClock();
    
    document.getElementById('active-session-zone').style.opacity = "1";
}

function completeCurrentActiveSession() {
    alert("Haircut marked complete! Next up can now be assigned.");
    document.getElementById('active-client-name').innerText = "None (Chair Empty)";
    document.getElementById('active-client-service').innerText = "Waiting for next selection line";
    document.getElementById('active-session-timer').innerText = "--:--";
    document.getElementById('active-session-zone').style.opacity = "0.5";
    clearInterval(activeTimer);
}

function removeClientFromQueue(index) {
    if (confirm(`Remove entry group details from queue?`)) {
        shopQueue.splice(index, 1);
        renderBarberLiveQueue();
    }
}

function submitIntakeForm() {
    const name = document.getElementById('intake-name').value.trim();
    const serviceSelect = document.getElementById('intake-service');
    const serviceName = serviceSelect.value;
    const duration = parseInt(serviceSelect.options[serviceSelect.selectedIndex].getAttribute('data-time'));

    if (!name) {
        alert("Please output a recognizable identification name.");
        return;
    }

    shopQueue.push({ name, service: serviceName, duration });
    document.getElementById('intake-name').value = ""; // Form clear down target
    navigateToBarber('scr-barber-dashboard');
}

function toggleChairStatus() {
    const toggle = document.querySelector('.toggle-switch-pill');
    toggle.classList.toggle('active');
    const isNowActive = toggle.classList.contains('active');
    alert(isNowActive ? "Chair status changed to: Accepting all clients" : "Chair status changed to: Off-line / App entries locked");
}