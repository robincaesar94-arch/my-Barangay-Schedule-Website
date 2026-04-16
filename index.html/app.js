const PageLogic = {
    home: `
    <div class="bento-page" style="grid-template-rows: auto 1fr auto; gap: 15px;">
        <div style="grid-column: span 3; display: flex; justify-content: space-between; align-items: flex-end;">
            <div>
                <h1 style="font-size: 2.8rem; font-weight: 800; line-height: 1; margin: 0;">Mabuhay, <br><span style="color:var(--electric)">Resident.</span></h1>
                <p style="margin: 10px 0 0; opacity: 0.5; font-size: 0.9rem; font-weight: 500;">Thursday, April 16, 2026</p>
            </div>
            <div style="text-align: right;">
                <div style="background: #E8EFFF; color: var(--electric); padding: 8px 15px; border-radius: 15px; font-size: 0.7rem; font-weight: 800;">
                    BRGY. RANG'AY
                </div>
            </div>
        </div>

        <div style="grid-column: span 2; background: white; border-radius: 32px; padding: 30px; box-shadow: var(--shadow); border: 1px solid rgba(0, 82, 255, 0.05); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
                <h3 style="margin: 0 0 15px; font-size: 1.1rem; display: flex; align-items: center; gap: 10px;">
                    <span style="font-size: 1.4rem;">✦</span> AI Command Hub
                </h3>
                <div style="position: relative;">
                    <input type="text" placeholder="Try: 'How do I get a permit?'" 
                           style="width:100%; padding: 18px 25px; border-radius: 20px; border: 1px solid #F1F5F9; background: #F8FAFC; outline: none; font-family: inherit; font-size: 0.9rem;">
                    <button style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: var(--electric); color: white; border: none; padding: 8px 15px; border-radius: 12px; font-weight: 800; font-size: 0.7rem; cursor: pointer;">ASK</button>
                </div>
            </div>
            <div style="display: flex; gap: 10px; margin-top: 20px;">
                <span style="font-size: 0.65rem; background: #F1F5F9; padding: 6px 12px; border-radius: 10px; color: #64748B; font-weight: 800; cursor: pointer;">#CLEARANCE</span>
                <span style="font-size: 0.65rem; background: #F1F5F9; padding: 6px 12px; border-radius: 10px; color: #64748B; font-weight: 800; cursor: pointer;">#TRASH-SCHED</span>
                <span style="font-size: 0.65rem; background: #F1F5F9; padding: 6px 12px; border-radius: 10px; color: #64748B; font-weight: 800; cursor: pointer;">#OFFICIALS</span>
            </div>
        </div>

        <div style="grid-column: span 1; display: grid; grid-template-rows: 1fr 1fr; gap: 15px;">
            <div style="background: var(--electric); color: white; border-radius: 32px; padding: 20px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
                <h2 style="margin: 0; font-size: 1.8rem;">86%</h2>
                <p style="font-size: 0.6rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; opacity: 0.8;">Service Rating</p>
            </div>
            <div style="background: var(--navy); color: white; border-radius: 32px; padding: 20px; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center;">
                <h2 style="margin: 0; font-size: 1.2rem;">99.8%</h2>
                <p style="font-size: 0.6rem; font-weight: 800; text-transform: uppercase; letter-spacing: 1px; opacity: 0.8;">Uptime</p>
            </div>
        </div>
`,
schedules: `
    <div class="bento-page" style="grid-template-rows: auto auto auto 1fr; gap: 15px; overflow-y: auto;">
        <div style="grid-column: span 3; display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <h2 style="margin:0; font-weight: 800;">Live Timeline</h2>
            <div style="display: flex; gap: 10px;">
                <span style="background: #10b981; color: white; padding: 4px 12px; border-radius: 50px; font-size: 0.65rem; font-weight: 800;">● LIVE UPDATES</span>
            </div>
        </div>

        <div style="grid-column: span 3; background: #EEF2FF; border-radius: 24px; padding: 20px; border: 1px solid rgba(0, 82, 255, 0.1); display: flex; align-items: center; gap: 20px;">
            <div style="font-size: 2.5rem;">🚛</div>
            <div style="flex: 1;">
                <b style="color: var(--electric); font-size: 1.1rem;">Basura Pickup: Non-Bio</b>
                <p style="margin: 4px 0 0; font-size: 0.85rem; opacity: 0.7;">Zone 1, 2, & 3 • Crew ID: #4402</p>
            </div>
            <div style="text-align: right;">
                <span style="display: block; font-size: 0.7rem; font-weight: 800; color: #10b981;">ONGOING</span>
                <small style="opacity: 0.5;">Ends at 11:00 AM</small>
            </div>
        </div>

        <div style="background: white; border-radius: 24px; padding: 20px; box-shadow: 0 10px 20px rgba(0,0,0,0.02); border-left: 5px solid var(--electric);">
            <div style="font-size: 1.2rem; margin-bottom: 8px;">🏥</div>
            <b style="font-size: 0.9rem;">Health Clinic</b>
            <p style="font-size: 0.75rem; opacity: 0.6; margin-top: 5px;">Maternal: Wed 9AM<br>Senior: Fri 1PM</p>
        </div>

        <div style="background: white; border-radius: 24px; padding: 20px; box-shadow: 0 10px 20px rgba(0,0,0,0.02);">
            <div style="font-size: 1.2rem; margin-bottom: 8px;">🏛️</div>
            <b style="font-size: 0.9rem;">Brgy. Session</b>
            <p style="font-size: 0.75rem; opacity: 0.6; margin-top: 5px;">Regular Council Meeting<br>Sunday at 2:00 PM</p>
        </div>

        <div style="background: var(--navy); color: white; border-radius: 24px; padding: 20px;">
            <div style="font-size: 1.2rem; margin-bottom: 8px;">📄</div>
            <b style="font-size: 0.9rem;">Cedula Drive</b>
            <p style="font-size: 0.75rem; opacity: 0.7; margin-top: 5px;">Mobile Desk: Covered Court<br>April 18-20</p>
        </div>

        <div style="grid-column: span 2; background: #FFFBEB; border-radius: 24px; padding: 20px; border: 1px solid #FEF3C7; display: flex; align-items: center; gap: 15px;">
            <div style="font-size: 1.5rem;">🔥</div>
            <div>
                <b style="color: #B45309; font-size: 0.9rem;">Fire Safety Seminar</b>
                <p style="margin:0; font-size: 0.75rem; opacity: 0.8;">Mandatory for Business Owners • April 25</p>
            </div>
        </div>

        <div style="grid-column: span 1; background: white; border-radius: 24px; padding: 20px; display: flex; flex-direction: column; justify-content: center; align-items: center; border: 1px dashed #CBD5E1;">
            <b style="font-size: 1.2rem; color: var(--electric);">+5</b>
            <small style="font-size: 0.6rem; opacity: 0.5; font-weight: 800; text-transform: uppercase;">More Events</small>
        </div>
    </div>
`,
    services: `
    <div class="bento-page" style="grid-template-rows: auto 1fr auto; gap: 15px;">
        <div style="grid-column: span 3; display: flex; justify-content: space-between; align-items: center;">
            <h2 style="margin:0; font-weight: 800;">Digital Terminal</h2>
            <div style="font-size: 0.7rem; color: var(--electric); font-weight: 800; border: 1px solid var(--electric); padding: 4px 10px; border-radius: 10px;">
                SYSTEM READY
            </div>
        </div>

        <div style="grid-column: span 3; display: grid; grid-template-columns: 1fr 1fr; gap: 15px; overflow-y: auto; padding-right: 5px;">
            
            <div class="service-card-extreme" style="background: white; border-radius: 25px; padding: 20px; border: 1px solid rgba(0, 82, 255, 0.05); transition: 0.3s;">
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <span style="font-size: 1.5rem;">📄</span>
                    <span style="font-size: 0.7rem; font-weight: 800; color: var(--electric);">₱50.00</span>
                </div>
                <b style="display: block; font-size: 0.9rem; margin-bottom: 5px;">Brgy. Clearance</b>
                <p style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 15px;">Standard requirement for employment & ID.</p>
                <button onclick="startApp('clearance')" style="width: 100%; background: var(--electric); color: white; border: none; padding: 10px; border-radius: 12px; font-weight: 800; font-size: 0.7rem; cursor: pointer;">APPLY NOW</button>
            </div>

            <div class="service-card-extreme" style="background: white; border-radius: 25px; padding: 20px; border: 1px solid rgba(0, 82, 255, 0.05);">
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px;">
                    <span style="font-size: 1.5rem;">🤝</span>
                    <span style="font-size: 0.7rem; font-weight: 800; color: #10b981;">FREE</span>
                </div>
                <b style="display: block; font-size: 0.9rem; margin-bottom: 5px;">Cert. of Indigency</b>
                <p style="font-size: 0.7rem; opacity: 0.6; margin-bottom: 15px;">For scholarship, medical, or legal aid.</p>
                <button onclick="startApp('indigency')" style="width: 100%; background: #00d1ff; color: white; border: none; padding: 10px; border-radius: 12px; font-weight: 800; font-size: 0.7rem; cursor: pointer;">APPLY NOW</button>
            </div>
`,
   directory: `
    <div class="bento-page" style="grid-template-rows: auto 1fr auto; gap: 15px;">
        <div style="grid-column: span 3; display: flex; justify-content: space-between; align-items: center;">
            <h2 style="margin:0; font-weight: 800;">Official Directory</h2>
            <div style="font-size: 0.7rem; color: #EF4444; font-weight: 800; display: flex; align-items: center; gap: 5px;">
                <span style="width:8px; height:8px; background:#EF4444; border-radius:50%; display:inline-block;"></span>
                EMERGENCY LINES ACTIVE
            </div>
        </div>

        <div style="grid-column: span 3; display: grid; grid-template-columns: 1fr 1fr; gap: 12px; overflow-y: auto; padding-right: 5px;">
            
            <div style="grid-column: span 2; background: #FEF2F2; border: 1px solid #FEE2E2; border-radius: 24px; padding: 20px; display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <b style="color: #B91C1C; display: block; font-size: 1.1rem;">Emergency Response</b>
                    <p style="margin: 0; font-size: 0.8rem; color: #B91C1C; opacity: 0.8;">Ambulance / Fire / Rescue</p>
                </div>
                <a href="tel:911" style="background: #EF4444; color: white; text-decoration: none; padding: 12px 24px; border-radius: 15px; font-weight: 800; font-size: 0.9rem; box-shadow: 0 10px 20px rgba(239, 68, 68, 0.2);">CALL 911</a>
            </div>

            <div style="background: white; border-radius: 24px; padding: 15px; border: 1px solid rgba(0, 82, 255, 0.05); display: flex; align-items: center; gap: 15px;">
                <div style="width: 50px; height: 50px; background: var(--electric); border-radius: 15px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 800;">PB</div>
                <div style="flex: 1;">
                    <b style="font-size: 0.85rem; display: block;">Hon. J. Dela Cruz</b>
                    <span style="font-size: 0.65rem; opacity: 0.5; font-weight: 800; text-transform: uppercase;">Punong Barangay</span>
                </div>
                <a href="tel:09170897769" style="text-decoration: none; font-size: 1.2rem;">📞</a>
            </div>

            <div style="background: white; border-radius: 24px; padding: 15px; border: 1px solid rgba(0, 82, 255, 0.05); display: flex; align-items: center; gap: 15px;">
                <div style="width: 50px; height: 50px; background: var(--navy); border-radius: 15px; display: flex; align-items: center; justify-content: center; color: white; font-weight: 800;">Sec</div>
                <div style="flex: 1;">
                    <b style="font-size: 0.85rem; display: block;">Admin Office</b>
                    <span style="font-size: 0.65rem; opacity: 0.5; font-weight: 800; text-transform: uppercase;">Secretary</span>
                </div>
                <a href="tel:0917 5757906" style="text-decoration: none; font-size: 1.2rem;">📞</a>
            </div>

            <div style="background: white; border-radius: 24px; padding: 15px; border: 1px solid rgba(0, 82, 255, 0.05); display: flex; align-items: center; gap: 15px;">
                <div style="width: 50px; height: 50px; background: #1e293b; border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">🛡️</div>
                <div style="flex: 1;">
                    <b style="font-size: 0.85rem; display: block;">Brgy. Tanod</b>
                    <span style="font-size: 0.65rem; opacity: 0.5; font-weight: 800; text-transform: uppercase;">Security Desk</span>
                </div>
                <a href="tel:09179766457" style="text-decoration: none; font-size: 1.2rem;">📞</a>
            </div>

            <div style="background: white; border-radius: 24px; padding: 15px; border: 1px solid rgba(0, 82, 255, 0.05); display: flex; align-items: center; gap: 15px;">
                <div style="width: 50px; height: 50px; background: #10b981; border-radius: 15px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">🏥</div>
                <div style="flex: 1;">
                    <b style="font-size: 0.85rem; display: block;">Health Center</b>
                    <span style="font-size: 0.65rem; opacity: 0.5; font-weight: 800; text-transform: uppercase;">Medical Staff</span>
                </div>
                <a href="tel:09170909866" style="text-decoration: none; font-size: 1.2rem;">📞</a>
            </div>

        </div>

        <div style="grid-column: span 3; background: var(--navy); color: white; border-radius: 20px; padding: 12px 20px; text-align: center;">
            <p style="margin:0; font-size: 0.7rem; letter-spacing: 1px; font-weight: 500;">OFFICE HOURS: MON-FRI | 8:00 AM - 5:00 PM</p>
        </div>
    </div>
`
};
// 1. THE NAVIGATION ENGINE
function nav(id) {
    const deck = document.getElementById('active-deck');
    
    // Inject the HTML string from your PageLogic object
    deck.innerHTML = PageLogic[id];
    
    // Update the button visual states (Blue/Navy)
    document.querySelectorAll('.nav-unit').forEach(btn => btn.classList.remove('active'));
    const activeBtn = document.getElementById(`btn-${id}`);
    if (activeBtn) activeBtn.classList.add('active');

    // IMPORTANT: Every time you swap HTML, you must re-attach the search logic
    if (id === 'home') bindHomeLogic();
}

// 2. MAKE THE HOME PAGE SEARCH & HASHTAGS WORK
function bindHomeLogic() {
    const input = document.querySelector('#active-deck input');
    const searchBtn = document.querySelector('#active-deck button');

    if (!input || !searchBtn) return;

    // Search function
    const performSearch = () => {
        const val = input.value.toLowerCase();
        if (val.includes('trash') || val.includes('sched')) nav('schedules');
        else if (val.includes('clearance') || val.includes('service')) nav('services');
        else if (val.includes('call') || val.includes('number')) nav('directory');
        else alert("AI Assistant: Searching for information regarding " + val);
    };

    searchBtn.onclick = performSearch;

    // Make #Hashtags clickable
    document.querySelectorAll('#active-deck span[style*="cursor: pointer"]').forEach(tag => {
        tag.onclick = () => {
            input.value = tag.innerText.replace('#', '').toLowerCase();
            performSearch();
        };
    });
}
/**
 * RANG'AY CORE ENGINE (Automatic Fix)
 * This script binds logic to your PageLogic strings dynamically.
 */

const App = {
    // 1. INITIALIZE THE SYSTEM
    init() {
        // Set the current date automatically on Home
        const now = new Date();
        this.today = now.toLocaleDateString('en-PH', { 
            weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' 
        });
        
        // Start on Home
        this.nav('home');
    },

    // 2. SMART NAVIGATION
    nav(id) {
        const deck = document.getElementById('active-deck');
        if (!deck) return console.error("Missing 'active-deck' in HTML");

        // Inject Content
        deck.innerHTML = PageLogic[id];

        // Update Bottom Nav Buttons
        document.querySelectorAll('.nav-unit').forEach(btn => btn.classList.remove('active'));
        const activeBtn = document.getElementById(`btn-${id}`);
        if (activeBtn) activeBtn.classList.add('active');

        // AUTO-FIX: Scan the new HTML for interactive elements
        this.autoBind(id);
    },

    // 3. AUTOMATIC LOGIC BINDING
    autoBind(pageId) {
        // Fix the Date on Home
        const dateDisplay = document.querySelector('#active-deck p');
        if (pageId === 'home' && dateDisplay) dateDisplay.innerText = this.today;

        // Fix the Search Bar Logic
        const searchInput = document.querySelector('#active-deck input');
        const searchBtn = document.querySelector('#active-deck button');
        
        if (searchInput && searchBtn) {
            const runSearch = () => {
                const query = searchInput.value.toLowerCase();
                if (query.includes('trash') || query.includes('sched')) this.nav('schedules');
                else if (query.includes('clearance') || query.includes('permit')) this.nav('services');
                else if (query.includes('call') || query.includes('who')) this.nav('directory');
                else alert("AI searching for: " + query);
            };

            searchBtn.onclick = runSearch;
            searchInput.onkeyup = (e) => { if (e.key === 'Enter') runSearch(); };
        }

        // Fix Hashtags
        document.querySelectorAll('#active-deck span[style*="cursor: pointer"]').forEach(tag => {
            tag.onclick = () => {
                if (searchInput) {
                    searchInput.value = tag.innerText.replace('#', '');
                    searchBtn.click();
                }
            };
        });
    }
};

// 4. GLOBAL ACCESSORS (For your onclick attributes)
window.nav = (id) => App.nav(id);

window.startApp = (service) => {
    alert(`⚡ Connecting to Rang'ay Digital Terminal...\nApplication for ${service.toUpperCase()} initialized.`);
};

// BOOT UP
document.addEventListener('DOMContentLoaded', () => App.init());
// 3. MAKE THE SERVICE "APPLY NOW" BUTTONS WORK
function startApp(serviceName) {
    // Basic functionality: Ask user and show a status
    const confirmApp = confirm("Proceed with application for " + serviceName + "?");
    if (confirmApp) {
        alert("Application for " + serviceName + " has been sent to Brgy. Rang'ay Admin.");
    }
}
// The Engine has detected the #OFFICIALS hashtag.
// Executing: App.nav('directory');
// 4. INITIALIZE
window.onload = () => {
    // Check if the deck exists before starting
    if (document.getElementById('active-deck')) {
        nav('home');
    } else {
        console.error("Error: ID 'active-deck' not found in HTML.");
    }
};
function nav(id) {
    document.getElementById('active-deck').innerHTML = PageLogic[id];
    document.querySelectorAll('.nav-unit').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`btn-${id}`).classList.add('active');
}

// Default to Home on startup
window.onload = () => nav('home'); 