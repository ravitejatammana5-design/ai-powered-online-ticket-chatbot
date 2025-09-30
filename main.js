// Main JavaScript for Heritage Travel Assistant

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });
    }
    
    // Destination Carousel
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const destinationCards = document.querySelectorAll('.destination-card');
    
    if (prevBtn && nextBtn && destinationCards.length > 0) {
        let currentIndex = 0;
        
        // Function to update carousel display
        function updateCarousel() {
            // For mobile view, show only one card at a time
            if (window.innerWidth < 768) {
                destinationCards.forEach((card, index) => {
                    if (index === currentIndex) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            } else {
                // For desktop, use CSS grid layout
                destinationCards.forEach(card => {
                    card.style.display = 'block';
                });
            }
        }
        
        // Initialize carousel
        updateCarousel();
        
        // Event listeners for carousel controls
        nextBtn.addEventListener('click', function() {
            if (window.innerWidth < 768) {
                currentIndex = (currentIndex + 1) % destinationCards.length;
                updateCarousel();
            }
        });
        
        prevBtn.addEventListener('click', function() {
            if (window.innerWidth < 768) {
                currentIndex = (currentIndex - 1 + destinationCards.length) % destinationCards.length;
                updateCarousel();
            }
        });
        
        // Update carousel on window resize
        window.addEventListener('resize', updateCarousel);
    }
    
    // Newsletter Form Submission
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            
            if (emailInput && emailInput.value) {
                // Show success message
                const successMessage = document.createElement('p');
                successMessage.textContent = 'Thank you for subscribing!';
                successMessage.classList.add('success-message');
                
                // Replace form with success message
                this.innerHTML = '';
                this.appendChild(successMessage);
                
                // In a real application, you would send this data to a server
                console.log('Newsletter subscription:', emailInput.value);
            }
        });
    }
    
    // Voice Assistant Floating Button
    const voiceAssistantBtn = document.getElementById('voice-assistant-btn');
    const voiceAssistantPopup = document.querySelector('.voice-assistant-popup');
    const closeBtn = document.querySelector('.close-btn');
    
    if (voiceAssistantBtn && voiceAssistantPopup && closeBtn) {
        voiceAssistantBtn.addEventListener('click', function() {
            voiceAssistantPopup.classList.toggle('active');
        });
        
        closeBtn.addEventListener('click', function() {
            voiceAssistantPopup.classList.remove('active');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId !== '#') {
                e.preventDefault();
                
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 100,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

// --- Inject bottom-right dual assistants (chat + voice) and settings ---
(function setupDualAssistants() {
    if (document.querySelector('.assistant-fab-br')) return;
    const root = document.body;
    if (!root) return;

    // FABs container
    const fab = document.createElement('div');
    fab.className = 'assistant-fab-br';
    fab.innerHTML = '<button id="fab-voice" class="assistant-fab-btn assistant-fab-voice" title="Voice Assistant">🎤</button>\n<button id="fab-chat" class="assistant-fab-btn assistant-fab-chat" title="Chat Assistant">💬</button>';
    root.appendChild(fab);

    // Chat popup
    const chat = document.createElement('div');
    chat.id = 'assistant-chat-popup';
    chat.className = 'assistant-popup';
    chat.innerHTML = ''+
        '<div class="chat-popup-header">'+
        '  <span>Chat Assistant</span>'+
        '  <div class="popup-controls">'+
        '    <button id="assistant-settings-btn" class="icon-btn" title="Settings">⚙</button>'+
        '    <button id="assistant-chat-close" class="icon-btn" title="Close">✕</button>'+
        '  </div>'+
        '</div>'+
        '<div class="chat-popup-body">'+
        '  <div id="assistant-chat-messages" class="chat-messages-area"></div>'+
        '  <div class="chat-quick-row">'+
        '    <button class="chat-qa-btn" data-text="I want to book a heritage site.">Book Heritage Site</button>'+
        '    <button class="chat-qa-btn" data-text="Help me with travel tickets.">Travel Tickets</button>'+
        '    <button class="chat-qa-btn" data-text="Show entertainment options.">Entertainment</button>'+
        '  </div>'+
        '  <div class="chat-input-row">'+
        '    <input id="assistant-chat-input" type="text" placeholder="Ask your questions here..." />'+
        '    <button id="assistant-chat-send" class="chat-send-btn">Send</button>'+
        '  </div>'+
        '</div>';
    root.appendChild(chat);

    // Voice popup
    const voice = document.createElement('div');
    voice.id = 'assistant-voice-popup';
    voice.className = 'assistant-popup';
    voice.innerHTML = ''+
        '<div class="voice-popup-header">'+
        '  <span>Voice Assistant</span>'+
        '  <div class="popup-controls">'+
        '    <button id="assistant-voice-close" class="icon-btn" title="Close">✕</button>'+
        '  </div>'+
        '</div>'+
        '<div class="voice-popup-body">'+
        '  <div id="assistant-voice-wave" class="voice-wave"></div>'+
        '  <div id="assistant-voice-transcript" class="voice-transcript"></div>'+
        '  <div class="voice-controls">'+
        '    <button id="assistant-voice-play">Play</button>'+
        '    <button id="assistant-voice-pause">Pause</button>'+
        '    <label>Vol <input id="assistant-voice-volume" type="range" min="0" max="1" step="0.05" value="1"></label>'+
        '    <label>Speed <input id="assistant-voice-speed" type="range" min="0.5" max="1.5" step="0.05" value="1"></label>'+
        '  </div>'+
        '  <div class="voice-listen">'+
        '    <button id="assistant-voice-ptt" class="voice-ptt">Hold to Talk</button>'+
        '    <label><input id="assistant-voice-continuous" type="checkbox"> Continuous</label>'+
        '    <select id="assistant-voice-lang">'+
        '      <option value="en-US" selected>English</option>'+
        '      <option value="hi-IN">Hindi</option>'+
        '    </select>'+
        '  </div>'+
        '</div>';
    root.appendChild(voice);

    // Settings
    const settings = document.createElement('div');
    settings.id = 'assistant-settings';
    settings.className = 'assistant-settings';
    settings.innerHTML = ''+
      '<div class="hdr"><span>Assistant Settings</span><button id="assistant-settings-close" class="icon-btn">✕</button></div>'+
      '<div class="body">'+
      '  <div class="row"><label for="assistant-vf-project">Voiceflow Project ID</label><input id="assistant-vf-project" type="text" placeholder="68d254479c73077c3f5b9bde"></div>'+
      '  <div class="row"><label for="assistant-voice-id">ElevenLabs Voice ID (optional)</label><input id="assistant-voice-id" type="text" placeholder="21m00Tcm4TlvDq8ikWAM"></div>'+
      '  <div class="actions"><button id="assistant-settings-cancel" class="btn cancel">Cancel</button><button id="assistant-settings-save" class="btn save">Save</button></div>'+
      '</div>';
    root.appendChild(settings);

    // Elements
    const fabChat = document.getElementById('fab-chat');
    const fabVoice = document.getElementById('fab-voice');
    const chatPopup = document.getElementById('assistant-chat-popup');
    const voicePopup = document.getElementById('assistant-voice-popup');
    const chatClose = document.getElementById('assistant-chat-close');
    const voiceClose = document.getElementById('assistant-voice-close');
    const settingsBtn = document.getElementById('assistant-settings-btn');
    const settingsEl = document.getElementById('assistant-settings');
    const settingsClose = document.getElementById('assistant-settings-close');
    const settingsCancel = document.getElementById('assistant-settings-cancel');
    const settingsSave = document.getElementById('assistant-settings-save');

    const STORAGE = { vfProject: 'hta_vf_project', voiceId: 'hta_voice_id' };
    const vfProjectInput = document.getElementById('assistant-vf-project');
    const voiceIdInput = document.getElementById('assistant-voice-id');
    if (vfProjectInput) vfProjectInput.value = localStorage.getItem(STORAGE.vfProject) || '';
    if (voiceIdInput) voiceIdInput.value = localStorage.getItem(STORAGE.voiceId) || '';

    const toggle = (el) => el && el.classList.toggle('active');
    fabChat && chatPopup && fabChat.addEventListener('click', ()=> toggle(chatPopup));
    fabVoice && voicePopup && fabVoice.addEventListener('click', ()=> toggle(voicePopup));
    chatClose && chatPopup && chatClose.addEventListener('click', ()=> chatPopup.classList.remove('active'));
    voiceClose && voicePopup && voiceClose.addEventListener('click', ()=> voicePopup.classList.remove('active'));
    settingsBtn && settingsEl && settingsBtn.addEventListener('click', ()=> settingsEl.classList.add('active'));
    settingsClose && settingsEl && settingsClose.addEventListener('click', ()=> settingsEl.classList.remove('active'));
    settingsCancel && settingsEl && settingsCancel.addEventListener('click', ()=> settingsEl.classList.remove('active'));

    settingsSave && settingsSave.addEventListener('click', ()=>{
        const vfProject = (vfProjectInput && vfProjectInput.value || '').trim();
        const voiceId = (voiceIdInput && voiceIdInput.value || '').trim();
        if (vfProject) localStorage.setItem(STORAGE.vfProject, vfProject); else localStorage.removeItem(STORAGE.vfProject);
        if (voiceId) localStorage.setItem(STORAGE.voiceId, voiceId); else localStorage.removeItem(STORAGE.voiceId);
        settingsEl && settingsEl.classList.remove('active');
    });

    // Chat to Voiceflow
    const chatMessages = document.getElementById('assistant-chat-messages');
    const chatInputEl = document.getElementById('assistant-chat-input');
    const chatSend = document.getElementById('assistant-chat-send');
    const qaButtons = document.querySelectorAll('.chat-qa-btn');
    function appendMsg(text, role) {
        if (!chatMessages) return;
        const el = document.createElement('div');
        el.className = role === 'user' ? 'msg-user' : 'msg-assistant';
        el.textContent = text;
        chatMessages.appendChild(el);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    function typing() { if (!chatMessages) return ()=>{}; const el = document.createElement('div'); el.className = 'msg-assistant'; el.textContent = 'Typing…'; chatMessages.appendChild(el); chatMessages.scrollTop = chatMessages.scrollHeight; return ()=> el.remove(); }
    async function vfText(text) {
        const done = typing();
        try {
            const project = localStorage.getItem(STORAGE.vfProject) || '';
            const res = await fetch('/api/v1/voice/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, projectID: project }) });
            const data = await res.json();
            done();
            const out = Array.isArray(data?.messages) ? data.messages : [];
            if (out.length === 0) appendMsg('Sorry, I did not understand that.', 'assistant'); else out.forEach(m => appendMsg(m, 'assistant'));
        } catch(e) { done(); appendMsg('Network error. Please try again.', 'assistant'); }
    }
    function sendChat() { const text = (chatInputEl && chatInputEl.value || '').trim(); if (!text) return; appendMsg(text, 'user'); chatInputEl && (chatInputEl.value = ''); vfText(text); }
    chatSend && chatSend.addEventListener('click', sendChat);
    chatInputEl && chatInputEl.addEventListener('keydown', (e)=>{ if (e.key === 'Enter') sendChat(); });
    qaButtons && qaButtons.forEach(b => b.addEventListener('click', ()=>{ const t = b.getAttribute('data-text') || b.textContent || 'Help'; appendMsg(t, 'user'); vfText(t); }));

    // Voice: SpeechRecognition + Voiceflow + ElevenLabs
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition; let currentAudio = null;
    if (SpeechRecognition) { recognition = new SpeechRecognition(); recognition.continuous = false; recognition.lang = 'en-US'; recognition.interimResults = true; recognition.maxAlternatives = 1; }
    const ptt = document.getElementById('assistant-voice-ptt');
    const vCont = document.getElementById('assistant-voice-continuous');
    const vLang = document.getElementById('assistant-voice-lang');
    const vTranscript = document.getElementById('assistant-voice-transcript');
    const wave = document.getElementById('assistant-voice-wave');
    const vPlay = document.getElementById('assistant-voice-play');
    const vPause = document.getElementById('assistant-voice-pause');
    const vVol = document.getElementById('assistant-voice-volume');
    const vSpeed = document.getElementById('assistant-voice-speed');
    function appendTranscript(text, role) { if (!vTranscript) return; const el = document.createElement('div'); el.className = role === 'user' ? 'msg-user' : 'msg-assistant'; el.textContent = text; vTranscript.appendChild(el); vTranscript.scrollTop = vTranscript.scrollHeight; }
    function setWave(active) { if (!wave) return; wave.style.background = active ? 'linear-gradient(90deg, rgba(255,107,53,0.25), rgba(247,147,30,0.25))' : 'linear-gradient(90deg, rgba(255,107,53,0.1), rgba(247,147,30,0.1))'; }
    async function vfNLU(text) {
        try {
            const project = localStorage.getItem(STORAGE.vfProject) || '';
            const voiceId = localStorage.getItem(STORAGE.voiceId) || '';
            const res = await fetch('/api/v1/voice/voice', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text, projectID: project, voiceId }) });
            const data = await res.json();
            if (!res.ok) throw new Error(data?.error || 'Voice error');
            const reply = data?.text || '';
            const url = data?.audioUrl || '';
            if (reply) appendTranscript(reply, 'assistant');
            if (url) {
                if (currentAudio) { currentAudio.pause(); currentAudio = null; }
                currentAudio = new Audio(url);
                currentAudio.volume = Number(vVol && vVol.value || 1);
                currentAudio.playbackRate = Number(vSpeed && vSpeed.value || 1);
                await currentAudio.play();
            } else if (reply && 'speechSynthesis' in window) {
                const u = new SpeechSynthesisUtterance(reply);
                u.lang = (vLang && vLang.value || 'en-US');
                u.rate = Number(vSpeed && vSpeed.value || 1);
                window.speechSynthesis.speak(u);
            }
        } catch(e) {
            appendTranscript('Network error. Please try again.', 'assistant');
        }
    }
    if (recognition && ptt) {
        let rec = false; const start = ()=>{ if (!rec) { rec = true; recognition.lang = (vLang && vLang.value || 'en-US'); recognition.continuous = !!(vCont && vCont.checked); recognition.start(); setWave(true); } }; const stop = ()=>{ if (rec) { rec = false; recognition.stop(); setWave(false); } };
        ptt.addEventListener('mousedown', start); ptt.addEventListener('mouseup', stop); ptt.addEventListener('mouseleave', stop); ptt.addEventListener('touchstart', (e)=>{ e.preventDefault(); start(); }); ptt.addEventListener('touchend', stop);
        recognition.onresult = function(e){ let finalText=''; for (let i=e.resultIndex;i<e.results.length;i++){ const r=e.results[i]; if (r.isFinal) finalText += r[0].transcript; } if (finalText.trim()){ appendTranscript(finalText.trim(), 'user'); vfNLU(finalText.trim()); } };
        recognition.onerror = function(ev){ appendTranscript('Mic error: '+ev.error, 'assistant'); setWave(false); };
    } else if (ptt) { ptt.disabled = true; ptt.textContent = 'Voice not supported'; }
    const vPlayBtn = document.getElementById('assistant-voice-play'); const vPauseBtn = document.getElementById('assistant-voice-pause'); const vVolEl = document.getElementById('assistant-voice-volume'); const vSpeedEl = document.getElementById('assistant-voice-speed');
    vPlayBtn && vPlayBtn.addEventListener('click', ()=> currentAudio && currentAudio.play());
    vPauseBtn && vPauseBtn.addEventListener('click', ()=> currentAudio && currentAudio.pause());
    vVolEl && vVolEl.addEventListener('input', ()=>{ if (currentAudio) currentAudio.volume = Number(vVolEl.value); });
    vSpeedEl && vSpeedEl.addEventListener('input', ()=>{ if (currentAudio) currentAudio.playbackRate = Number(vSpeedEl.value); });
})();