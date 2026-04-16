// Initialization of Antigravity Engine
const app = AG.init();

// Mock Data for Schedules (In production, fetch from Firestore/Google Sheets)
const schedules = [
    { title: "Garbage Collection (Purok 1-4)", time: "Mon/Thu, 8:00 AM", category: "Sanitation" },
    { title: "Barangay Council Session", time: "Wednesdays, 2:00 PM", category: "Administrative" },
    { title: "Senior Citizen Health Check", time: "Friday, 9:00 AM", category: "Health" }
];

// Render Schedules to UI
const renderSchedules = () => {
    const container = document.getElementById('schedule-container');
    container.innerHTML = schedules.map(item => `
        <div class="ag-card ag-animate fade-in">
            <span class="text-xs font-bold text-gov-red uppercase">${item.category}</span>
            <h3 class="text-xl font-bold mt-2">${item.title}</h3>
            <p class="text-neutral-600 mt-2">${item.time}</p>
            <button class="ag-btn-link mt-4 text-gov-blue">Set Reminder</button>
        </div>
    `).join('');
};

// Google AI Studio (Gemini API) Integration
async function askBarangayAI(query) {
    const API_KEY = "YOUR_GOOGLE_AI_STUDIO_KEY"; // Secure this via backend in production
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

    const prompt = `You are an official Barangay Assistant in the Philippines. 
    Answer this resident query based on official data: ${query}. 
    Translate to Tagalog if the question is in Tagalog. Keep it concise.`;

    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
        });
        const data = await response.json();
        return data.candidates[0].content.parts[0].text;
    } catch (error) {
        return "I'm sorry, I'm having trouble connecting to the hall right now.";
    }
}

// Chat UI Logic
const toggleChat = () => document.getElementById('chat-window').classList.toggle('hidden');

document.getElementById('chat-input').addEventListener('keypress', async (e) => {
    if (e.key === 'Enter') {
        const userMsg = e.target.value;
        const log = document.getElementById('chat-logs');
        
        log.innerHTML += `<p class='mb-2'><b>You:</b> ${userMsg}</p>`;
        e.target.value = '';

        const aiRes = await askBarangayAI(userMsg);
        log.innerHTML += `<p class='mb-2 text-gov-blue'><b>AI:</b> ${aiRes}</p>`;
        log.scrollTop = log.scrollHeight;
    }
});

// Run on Load
document.addEventListener('DOMContentLoaded', () => {
    renderSchedules();
    app.refreshAnimations();
});