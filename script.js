const content = {
    en: {
        title: "Mein Hoon Na",
        heroHeadline: "Expand Your Horizon",
        heroSubline: "Get the latest updates and tips across multiple categories in your preferred language.",
        exploreBtn: "Explore Now",
        sectionHeading: "Featured Categories",
        updatesHeading: "Latest Updates & Tips",
        toggleText: "اردو",
        categories: [
            { id: 'news', name: 'Latest News', icon: 'fa-newspaper', desc: 'Breaking news from around the globe.', url: 'https://news.google.com' },
            { id: 'world_info', name: 'World Info', icon: 'fa-earth-americas', desc: 'Country profiles, maps, and stats.', url: 'https://www.cia.gov/the-world-factbook/' },
            { id: 'entertainment', name: 'Entertainment', icon: 'fa-film', desc: 'Latest from movies, stars, and shows.', url: 'https://www.youtube.com' },
            { id: 'cricket', name: 'Cricket', icon: 'fa-bat-ball', desc: 'Live scores, match analysis, and updates.', url: 'https://www.espncricinfo.com' },
            { id: 'sports', name: 'Sports', icon: 'fa-medal', desc: 'Football, Tennis, Hockey and more.', url: 'https://www.bbc.com/sport' },
            { id: 'islamic', name: 'Islamic', icon: 'fa-mosque', desc: 'Daily hadith, prayers, and history.', url: 'https://www.islamicfinder.org' },
            { id: 'gk', name: 'General Knowledge', icon: 'fa-globe', desc: 'Interesting facts about the world.', url: 'https://www.nationalgeographic.com' },
            { id: 'science', name: 'Science', icon: 'fa-atom', desc: 'New discoveries and cosmic updates.', url: 'https://www.sciencemag.org' },
            { id: 'math', name: 'Math', icon: 'fa-calculate', desc: 'Quick tips, tricks and formulas.', url: 'https://www.wolframalpha.com' },
            { id: 'ai_it', name: 'AI & IT', icon: 'fa-microchip', desc: 'Latest in Artificial Intelligence and tech.', url: 'https://www.theverge.com/ai-artificial-intelligence' },
            { id: 'jobs', name: 'Jobs', icon: 'fa-briefcase', desc: 'Find latest career opportunities globally.', url: 'https://www.indeed.com' }
        ],
        updates: [
            { category: 'Jobs', title: 'Major Tech Companies Hiring for Remote Roles', tag: 'Career' },
            { category: 'AI & IT', title: 'OpenAI announces new GPT-5 Model Features', tag: 'AI' },
            { category: 'News', title: 'Global Summit 2026: Future of Technology', tag: 'News' }
        ]
    },
    ur: {
        title: "میں ہوں نا",
        heroHeadline: "اپنے علم میں اضافہ کریں",
        heroSubline: "اپنی پسندیدہ زبان میں متعدد زمروں میں تازہ ترین اپ ڈیٹس اور ٹپس حاصل کریں۔",
        exploreBtn: "ابھی دریافت کریں",
        sectionHeading: "نمایاں زمرہ جات",
        updatesHeading: "تازہ ترین اپ ڈیٹس اور ٹپس",
        toggleText: "English",
        categories: [
            { id: 'news', name: 'تازہ ترین خبریں', icon: 'fa-newspaper', desc: 'دنیا بھر سے بریکنگ نیوز۔', url: 'https://news.google.com' },
            { id: 'world_info', name: 'عالمی معلومات', icon: 'fa-earth-americas', desc: 'ممالک کے پروفائلز، نقشے اور اعداد و شمار۔', url: 'https://www.cia.gov/the-world-factbook/' },
            { id: 'entertainment', name: 'انٹرٹینمنٹ', icon: 'fa-film', desc: 'فلموں، ستاروں اور شوز کی تازہ ترین خبریں۔', url: 'https://www.youtube.com' },
            { id: 'cricket', name: 'کرکٹ', icon: 'fa-bat-ball', desc: 'لائیو اسکورز، میچ تجزیہ اور اپ ڈیٹس۔', url: 'https://www.espncricinfo.com' },
            { id: 'sports', name: 'کھیل', icon: 'fa-medal', desc: 'فٹ بال، ٹینس، ہاکی اور بہت کچھ۔', url: 'https://www.bbc.com/sport' },
            { id: 'islamic', name: 'اسلامی معلومات', icon: 'fa-mosque', desc: 'روزانہ حدیث، دعائیں اور تاریخ۔', url: 'https://www.islamicfinder.org' },
            { id: 'gk', name: 'جنرل نالج', icon: 'fa-globe', desc: 'دنیا کے بارے میں دلچسپ حقائق۔', url: 'https://www.nationalgeographic.com' },
            { id: 'science', name: 'سائنس', icon: 'fa-atom', desc: 'نئی دریافتیں اور کائناتی اپ ڈیٹس۔', url: 'https://www.sciencemag.org' },
            { id: 'math', name: 'ریاضی', icon: 'fa-calculate', desc: 'فوری تجاویز، چالیں اور فارمولے۔', url: 'https://www.wolframalpha.com' },
            { id: 'ai_it', name: 'مصنوعی ذہانت اور آئی ٹی', icon: 'fa-microchip', desc: 'مصنوعی ذہانت اور ٹیکنالوجی میں تازہ ترین۔', url: 'https://www.theverge.com/ai-artificial-intelligence' },
            { id: 'jobs', name: 'ملازمتیں', icon: 'fa-briefcase', desc: 'عالمی سطح پر کیریئر کے تازہ ترین مواقع تلاش کریں۔', url: 'https://pk.indeed.com' }
        ],
        updates: [
            { category: 'ملازمتیں', title: 'بڑی ٹیک کمپنیاں ریموٹ کرداروں کے لیے بھرتی کر رہی ہیں', tag: 'کیریئر' },
            { category: 'مصنوعی ذہانت', title: 'اوپن اے آئی نے جی پی ٹی-5 کی نئی خصوصیات کا اعلان کر دیا', tag: 'اے آئی' }
        ]
    }
};

let currentLang = 'en';
let searchTerm = '';

function init() {
    // Hide Loader
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) loader.style.display = 'none';
        renderContent();
    }, 1500);

    // Theme Logic
    const themeBtn = document.getElementById('theme-nav-btn');
    const themePanel = document.getElementById('theme-panel');
    themeBtn.addEventListener('click', () => {
        themePanel.style.display = themePanel.style.display === 'flex' ? 'none' : 'flex';
    });

    document.querySelectorAll('.theme-opt').forEach(opt => {
        opt.addEventListener('click', () => {
            const theme = opt.getAttribute('data-theme');
            document.body.className = 'dark-mode'; // Reset classes
            if (currentLang === 'ur') document.body.classList.add('urdu');
            if (theme !== 'default') {
                document.body.classList.add(`theme-${theme}`);
                if (theme === 'light') document.body.classList.remove('dark-mode');
            }
            themePanel.style.display = 'none';
        });
    });

    // AI Chat Logic
    const chatToggle = document.getElementById('chat-toggle-btn');
    const chatWidget = document.getElementById('ai-chat-widget');
    const closeChat = document.getElementById('close-chat');
    const chatInput = document.getElementById('chat-input');
    const sendChat = document.getElementById('send-chat');
    const voiceBtn = document.getElementById('voice-btn');
    const chatMessages = document.getElementById('chat-messages');

    // Voice Interaction (Speech to Text)
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    let recognition;
    if (SpeechRecognition) {
        recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            voiceBtn.classList.add('listening');
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            chatInput.value = transcript;
            handleChat();
        };

        recognition.onend = () => {
            voiceBtn.classList.remove('listening');
        };
    }

    voiceBtn.addEventListener('click', () => {
        if (recognition) {
            recognition.start();
        } else {
            alert("Voice recognition is not supported in this browser.");
        }
    });

    // Voice Synthesis (Text to Speech)
    const speak = (text) => {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel(); // Stop any current speech
            const utterance = new SpeechSynthesisUtterance(text);
            // Auto-detect language or use a default
            window.speechSynthesis.speak(utterance);
        }
    };

    chatToggle.addEventListener('click', () => {
        chatWidget.style.display = chatWidget.style.display === 'flex' ? 'none' : 'flex';
    });

    closeChat.addEventListener('click', () => {
        chatWidget.style.display = 'none';
        if (window.speechSynthesis) window.speechSynthesis.cancel();
    });

    const addMessage = (text, sender) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `msg ${sender}`;
        msgDiv.innerText = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const handleChat = () => {
        const val = chatInput.value.trim();
        if (!val) return;
        addMessage(val, 'user');
        chatInput.value = '';

        // Simulating AI Response
        setTimeout(() => {
            let response = "I'm searching my knowledge base for you... Mein Hoon Na! I suggest checking out our Science or World Info categories.";
            addMessage(response, 'bot');
            speak(response);
        }, 1000);
    };

    sendChat.addEventListener('click', handleChat);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleChat();
    });

    // Language Toggle is now handled by Google Translate Widget

    // Search Logic
    const searchInput = document.getElementById('main-search');
    searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value.toLowerCase();
        renderContent();
    });

    // Handle Enter key for direct Google search
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && searchTerm.trim()) {
            window.open(`https://www.google.com/search?q=${encodeURIComponent(searchTerm)}`, '_blank');
        }
    });

    document.getElementById('search-btn').addEventListener('click', () => {
        if (searchTerm.trim()) {
            window.open(`https://www.google.com/search?q=${encodeURIComponent(searchTerm)}`, '_blank');
        } else {
            document.getElementById('categories').scrollIntoView();
        }
    });

    document.getElementById('search-nav-btn').addEventListener('click', () => {
        document.getElementById('main-search').focus();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Back to Top Logic
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTopBtn.style.display = 'flex';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'ur' : 'en';
    document.body.classList.toggle('urdu', currentLang === 'ur');
    renderContent();
}

function renderContent() {
    const data = content[currentLang];

    // Static UI Text
    document.getElementById('main-title').innerHTML = currentLang === 'en' ? 'Mein Hoon<span>Na</span>' : 'میں ہوں<span>نا</span>';
    document.getElementById('hero-headline').innerText = data.heroHeadline;
    document.getElementById('hero-subline').innerText = data.heroSubline;
    document.getElementById('explore-btn').innerText = data.exploreBtn;
    document.getElementById('section-heading').innerText = data.sectionHeading;
    document.getElementById('updates-heading').innerText = data.updatesHeading;
    document.getElementById('toggle-text').innerText = data.toggleText;
    document.getElementById('main-search').placeholder = currentLang === 'en' ? "Search for anything on Google..." : "گوگل پر کچھ بھی تلاش کریں...";

    // Filter Categories
    const filteredCategories = data.categories.filter(cat =>
        cat.name.toLowerCase().includes(searchTerm) ||
        cat.desc.toLowerCase().includes(searchTerm)
    );

    // Render Categories
    const grid = document.getElementById('category-grid');
    if (filteredCategories.length > 0) {
        grid.innerHTML = filteredCategories.map(cat => `
            <a href="${cat.url}" target="_blank" class="card-link">
                <div class="card animate-up">
                    <i class="fas ${cat.icon}"></i>
                    <h4>${cat.name}</h4>
                    <p>${cat.desc}</p>
                </div>
            </a>
        `).join('');
    } else {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 2rem;">
                <p>${currentLang === 'en' ? 'No categories found matching your search.' : 'آپ کی تلاش کے مطابق کوئی زمرہ نہیں ملا۔'}</p>
                <a href="https://www.google.com/search?q=${encodeURIComponent(searchTerm)}" target="_blank" class="btn-primary" style="display: inline-block; margin-top: 1rem;">
                    ${currentLang === 'en' ? 'Search on Google' : 'گوگل پر تلاش کریں'}
                </a>
            </div>
        `;
    }

    // Filter Updates
    const filteredUpdates = data.updates.filter(upd =>
        upd.title.toLowerCase().includes(searchTerm) ||
        upd.category.toLowerCase().includes(searchTerm)
    );

    // Render Updates
    const updatesBox = document.getElementById('updates-content');
    if (filteredUpdates.length > 0) {
        updatesBox.innerHTML = filteredUpdates.map(upd => `
            <div class="update-card animate-up">
                <span class="tag">${upd.tag}</span>
                <small style="display: block; margin-bottom: 0.5rem; opacity: 0.7;">${upd.category}</small>
                <h3>${upd.title}</h3>
                <p style="margin-top: 1rem; color: var(--text-secondary); font-size: 0.9rem;">
                    ${currentLang === 'en' ? 'Read the full story and detailed analysis of this update.' : 'اس اپ ڈیٹ کی مکمل کہانی اور تفصیلی تجزیہ پڑھیں۔'}
                </p>
            </div>
        `).join('');
    } else {
        updatesBox.innerHTML = `<p style="grid-column: 1/-1; text-align: center;">${currentLang === 'en' ? 'No updates found.' : 'کوئی اپ ڈیٹ نہیں ملی۔'}</p>`;
    }
}

window.onload = init;
