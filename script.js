// --- MA'LUMOTLAR BAZASI (Savollar aynan siz bergan matn bo'yicha) ---

const questions = [
    { 
        q: "Ballon d'Or'ni birinchi marta kim olgan?", 
        options: ["Alfredo Di Stéfano", "Stanley Matthews", "Lev Yashin", "Ferenc Puskás"], 
        answer: 1 // b)
    },
    { 
        q: "Jahon chempionatida (FIFA World Cup) eng tez kiritilgan gol kim tomonidan va qaysi turnirda ushbu gol boʻlgan?", 
        options: ["Hakan Şükür — 2002", "Clint Dempsey — 2014", "Johan Neeskens — 1978", "Bryan Robson — 1982"], 
        answer: 0 // a)
    },
    { 
        q: "UEFA Chempionlar Ligasi/European Cupni bosh murabbiy sifatida 4 marta yutgan — bu rekord kimga tegishli?", 
        options: ["Sir Alex Ferguson", "Zinedine Zidane", "Carlo Ancelotti", "Bob Paisley"], 
        answer: 2 // c)
    },
    { 
        q: "“Total Football” kontseptsiyasini amalda birinchi boʻlib tatbiq qilgan (va bu yondashuv bilan mashhur bo‘lgan) gollandiyalik murabbiy kim?", 
        options: ["Johan Cruyff", "Rinus Michels", "Guus Hiddink", "Louis van Gaal"], 
        answer: 1 // b)
    },
    { 
        q: "Qaysi futbolchi Chempionlar Ligasi kubogini uchta turli klub bilan yutgan yagona oʻyinchidir?", 
        options: ["Clarence Seedorf", "Cristiano Ronaldo", "Xavi", "Paolo Maldini"], 
        answer: 0 // a)
    },
    { 
        q: "“Hand of God” deb atalgan mashhur gol qaysi Jahon chempionatida kiritilgan?", 
        options: ["1982", "1986", "1990", "1978"], 
        answer: 1 // b)
    },
    { 
        q: "Tashqi maydondagi “false nine” nima anglatadi?", 
        options: ["Markaziy himoyachi sifatida hujumchining oʻynashi", "An’anaviy raqam 9 hujumchining old maydonda tura olmasligi", "Markaziy forwardning chuqurroqqa tushib ijro etadigan roli", "Ortga qaytib, himoyaga yordam beruvchi qanot himoyachisi"], 
        answer: 2 // c)
    },
    { 
        q: "Lev Yashin nimasi bilan noyobdir?", 
        options: ["Birinchi uch karra Olimpiya chempioni bo‘lgan futbolchi", "Ballon d'Orni yutgan yagona darvozabon", "Eng koʻp assist qilgan darvozabon", "Hech qachon penalti kim oʻtkazmagan"], 
        answer: 1 // b)
    },
    { 
        q: "1956-yilda ilk “European Cup”ni (hozirgi Chempionlar Ligasi avlodi) yutgan klub qaysi?", 
        options: ["Benfica", "AC Milan", "Real Madrid", "Barcelona"], 
        answer: 2 // c)
    },
    { 
        q: "FIFA Jahon chempionatida bitta turnirda eng koʻp gol urgan rekord kimga tegishli?", 
        options: ["Gerd Müller", "Just Fontaine", "Miroslav Klose", "Ronaldo Nazário"], 
        answer: 1 // b) Just Fontaine
    },
    { 
        q: "“La Bombonera” stadioni qaysi klubga tegishli?", 
        options: ["River Plate", "Boca Juniors", "San Lorenzo", "Independiente"], 
        answer: 1 // b)
    },
    { 
        q: "Copa Libertadores — bu qaysi mintaqaning klublari oʻrtasidagi asosiy musobaqasi?", 
        options: ["Afrika", "Osiyo", "Janubiy Amerika", "Shimoliy Amerika"], 
        answer: 2 // c)
    },
    { 
        q: "Qaysi mamlakat eng koʻp FIFA Jahon chempionligini qo‘lga kiritgan?", 
        options: ["Germaniya", "Argentina", "Braziliya", "Italiya"], 
        answer: 2 // c)
    },
    { 
        q: "Futbol qonunlariga koʻra, hakam tomonidan minimal “toʻxtab qolish vaqti” (stoppage time) belgilanganmi?", 
        options: ["Ha, har yarim soatda kamida 1 daqiqa", "Ha, minimal 2 daqiqa belgilangan", "Yoʻq — hakamning ixtiyoriy qarori, aniq minimal belgilangan emas", "Ha, minimal 30 soniya belgilangan"], 
        answer: 2 // c)
    },
    { 
        q: "“Old Lady” taxallusi qaysi klubga tegishli?", 
        options: ["AC Milan", "Juventus", "Inter Milan", "Napoli"], 
        answer: 1 // b)
    },
    { 
        q: "Jahon chempionatida mullif sifatida eng koʻp gol (international) rekord egasi kim?", 
        options: ["Ali Daei", "Cristiano Ronaldo", "Lionel Messi", "Ferenc Puskás"], 
        answer: 1 // b) Cristiano Ronaldo
    },
    { 
        q: "1966-yilda Jahon chempionati qaysi mamlakatda oʻtkazilgan?", 
        options: ["Chili", "Angliya", "Meksika", "Ispaniya"], 
        answer: 1 // b)
    },
    { 
        q: "“Away goals” qoidasi qaysi holatda qoʻllanilgan edi (klubi turnirlarida — klassik ma’noda)?", 
        options: ["Bir klub oʻyinchilarining soni teng boʻlsa, penalti orqali qaror qabul qilish", "Ikki oʻyinli juftlikda jami hisob teng kelsa, safardagi gollar soniga qarab gʻolib aniqlanardi", "Oʻyin davomida uy egasi safardagi gollarni ikki baravar yozgan deb hisoblash", "Faqat final oʻyinlarida qoʻllanardi"], 
        answer: 1 // b)
    },
    { 
        q: "FIFA tomonidan rasmiy tarzda “eng yaxshi darvozabon” uchun atalgan sovrin qaysi ism bilan nomlangan?", 
        options: ["Yashin Trophy", "Lev Yashin Cup", "Neuer Award", "Dida Prize"], 
        answer: 0 // a)
    },
    { 
        q: "Jahon chempionatida 5 ta gʻalaba bilan “Golden Boot”ni olgan va 2010 yil turnirida eng koʻp gol muallifi boʻlgan futbolchi kim?", 
        options: ["David Villa", "Thomas Müller", "Diego Forlán", "Wesley Sneijder"], 
        answer: 1 // b)
    }
];

const newsData = [
    "SEA Games finalida Vyetnam terma jamoasi qo‘shimcha vaqtda g‘alaba qozondi. Vietnam erkaklar futbolida mezbon Tayland ustidan qo‘shimcha vaqtda gol urib oltin medalni qo‘lga kiritdi.",
    "FIFA va Netflix yangi futbol video o‘yini ustida hamkorlik qildi. FIFA Netflix bilan birgalikda aʼzo bo‘lganlarga bepul futbol o‘yinini taqdim etishni e’lon qildi.",
    "Real Madrid transfer yangiliklari va shov-shuvlar. Madrid klubi bo‘yicha Ousmane Diomande, Yang Min-hyeok, Rayan, Nico Williams va boshqa futbolchilar bilan bog‘liq so‘nggi transfer yangiliklari e’lon qilindi.",
    "Saudiya Arabistoni vs BAA o‘yini ob-havo sabab kechiktirildi. Dohada kuchli yomg‘ir tufayli Saudiya Arabistoni va BAA o‘rtasidagi o‘yin qoldirildi.",
    "Bayer Leverkusen qish tanaffusigacha 2-o‘rinni egallashga intilmoqda. Kasper Hjulmand murabbiyligi ostida jamoa Bundesligada yuqori o‘rin uchun kurashmoqda.",
    "Crystal Palace vs KuPS Kuopio o‘yini haqida yangilanishlar. Yevropa Konferensiya Ligasidagi hozirgi statistikalar va natijalar e’lon qilindi.",
    "Copa Colombia finalida muxlislar to‘s-to‘s kelib, mojarolar yuz berdi. Atletico Nacional va Independiente Medellín o‘rtasidagi final g‘olibi aniqlangach, muxlislar maydonga bostirib kirib tartibsizliklar bo‘ldi.",
    "16-chi Globe Soccer Awards nominatsiyasi e’lon qilindi. Dubayda 2025 yil yakuniga bag‘ishlangan Globe Soccer Awards saralash finalchilari e’lon qilindi va g‘oliblar 28 dekabrda aniqlanadi.",
    "Bir qator klublarda so‘nggi transfer va natijalar haqida xabarlar. “Nyukasl” futbolchisi jarohat olgani, Arsenal afsonasi jamoa haqida fikr bildirgani, PSJ va Flamengo o‘rtasidagi penalti seriyasi kabi yangiliklar.",
    "18 dekabr kuni turli futbol musobaqalarida natijalar e’lon qilindi. SEA Games 33 final, EFL viktorinalar, Ispaniya Kubogi va boshqa ko‘plab liga/turnirda kun davomida o‘yinlar natijalari chiqmoqda."
];

const playersData = [
    { name: "Lamine Yamal (Barcelona)", price: "€200 mln" },
    { name: "Erling Haaland (Manchester City)", price: "€200 mln" },
    { name: "Kylian Mbappé (Real Madrid)", price: "€200 mln" },
    { name: "Jude Bellingham (Real Madrid)", price: "€160 mln" },
    { name: "Vinícius Júnior (Real Madrid)", price: "€150 mln" },
    { name: "Pedri (Barcelona)", price: "€140 mln" },
    { name: "Jamal Musiala (Bayern Munich)", price: "€140 mln" },
    { name: "Michael Olise (Bayern Munich)", price: "€130 mln" },
    { name: "Bukayo Saka (Arsenal)", price: "€130 mln" },
    { name: "Cole Palmer (Chelsea)", price: "€120 mln" },
    { name: "Federico Valverde (Real Madrid)", price: "€120 mln" },
    { name: "Declan Rice (Arsenal)", price: "€120 mln" },
    { name: "Alexander Isak (Liverpool)", price: "€120 mln" },
    { name: "Moisés Caicedo (Chelsea)", price: "€110 mln" },
    { name: "João Neves (PSG)", price: "€110 mln" }
];

const clubsData = [
    { name: "Real Madrid (LaLiga)", price: "€1.38 mlrd" },
    { name: "Arsenal FC (Premier League)", price: "€1.29 mlrd" },
    { name: "Manchester City (Premier League)", price: "€1.19 mlrd" },
    { name: "Paris Saint-Germain (Ligue 1)", price: "€1.19 mlrd" },
    { name: "Chelsea FC (Premier League)", price: "€1.18 mlrd" },
    { name: "FC Barcelona (LaLiga)", price: "€1.12 mlrd" },
    { name: "Liverpool FC (Premier League)", price: "€1.04 mlrd" },
    { name: "Bayern Munich (Bundesliga)", price: "€951.65 mln" },
    { name: "Tottenham Hotspur (Premier League)", price: "€878.50 mln" },
    { name: "Manchester United (Premier League)", price: "€719.15 mln" },
    { name: "Newcastle United (Premier League)", price: "€712.95 mln" },
    { name: "Inter Milan (Serie A)", price: "€693.80 mln" },
    { name: "Nottingham Forest (Premier League)", price: "€619.60 mln" },
    { name: "Juventus FC (Serie A)", price: "€602.70 mln" },
    { name: "Atlético de Madrid (LaLiga)", price: "€589.00 mln" }
];

const transfersData = [
    { txt: "Alexander Isak → Liverpool", price: "€145.00 mln" },
    { txt: "Florian Wirtz → Liverpool", price: "€125.00 mln" },
    { txt: "Hugo Ekitiké → Liverpool", price: "€95.00 mln" },
    { txt: "Benjamin Šeško → Manchester United", price: "€76.50 mln" },
    { txt: "Victor Osimhen → Galatasaray", price: "€75.00 mln" },
    { txt: "Nick Woltemade → Newcastle United", price: "€75.00 mln" },
    { txt: "Bryan Mbeumo → Manchester United", price: "€75.00 mln" },
    { txt: "Viktor Gyökeres → Arsenal", price: "€65.80 mln" },
    { txt: "Trent Alexander-Arnold → Real Madrid", price: "€10.00 mln" },
    { txt: "Matheus Cunha → Manchester United", price: "€74.20 mln" }
];

// --- GLOBAL O'ZGARUVCHILAR ---
let currentQuestionIndex = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;
let timer;
let timeLeft = 120;
let userName = "";
let userQuizHistory = []; // Foydalanuvchi javoblarini saqlash uchun

// --- NAVIGATSIYA ---

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => {
        s.classList.remove('active');
        s.classList.add('hidden');
    });
    const target = document.getElementById(screenId);
    target.classList.remove('hidden');
    target.classList.add('active');
}

function showLogin() { showScreen('login-page'); }

function handleLogin(e) {
    e.preventDefault();
    const nameInput = document.getElementById('username').value;
    const ageInput = document.getElementById('userage').value;
    
    if(nameInput && ageInput) {
        userName = nameInput;
        document.getElementById('player-name-display').innerText = `O'yinchi: ${userName} (${ageInput} yosh)`;
        showScreen('main-menu');
    }
}

function goHome() {
    clearInterval(timer);
    showScreen('main-menu');
}

function showSection(sectionType) {
    showScreen(sectionType);
    if(sectionType === 'news') loadNews();
    if(sectionType === 'players') loadPlayers();
    if(sectionType === 'clubs') loadClubs();
    if(sectionType === 'transfers') loadTransfers();
}

// --- MA'LUMOT YUKLASH FUNKSIYALARI ---

function loadNews() {
    const container = document.getElementById('news-container');
    container.innerHTML = "";
    newsData.forEach((news, index) => {
        container.innerHTML += `<div class="news-item"><strong>${index+1}.</strong> ${news}</div>`;
    });
}

function loadPlayers() {
    const tbody = document.querySelector('#players-table tbody');
    tbody.innerHTML = "";
    playersData.forEach((p, i) => {
        tbody.innerHTML += `<tr><td>${i+1}</td><td>${p.name}</td><td>${p.price}</td></tr>`;
    });
}

function loadClubs() {
    const tbody = document.querySelector('#clubs-table tbody');
    tbody.innerHTML = "";
    clubsData.forEach((c, i) => {
        tbody.innerHTML += `<tr><td>${i+1}</td><td>${c.name}</td><td>${c.price}</td></tr>`;
    });
}

function loadTransfers() {
    const container = document.getElementById('transfers-container');
    container.innerHTML = "";
    transfersData.forEach((t, i) => {
        container.innerHTML += `
            <div class="transfer-item">
                <div style="font-weight:bold; font-size: 1.1em">${i+1}. ${t.txt}</div>
                <div style="color: #00ff88;">💰 ${t.price}</div>
            </div>`;
    });
}

// --- VIKTORINA MANTIG'I ---

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    userQuizHistory = []; // Tarixni tozalash
    showScreen('quiz-section');
    loadQuestion();
}

function loadQuestion() {
    timeLeft = 120; // 120 sekund
    document.getElementById('time-left').innerText = timeLeft;
    clearInterval(timer);
    startTimer();

    const currentQ = questions[currentQuestionIndex];
    document.getElementById('current-q-num').innerText = currentQuestionIndex + 1;
    document.getElementById('question-text').innerText = currentQ.q;

    const optsContainer = document.getElementById('options-container');
    optsContainer.innerHTML = "";

    const labels = ['a)', 'b)', 'c)', 'd)'];
    currentQ.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = `${labels[index]} ${opt}`;
        btn.onclick = () => selectAnswer(index, btn);
        optsContainer.appendChild(btn);
    });
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById('time-left').innerText = timeLeft;
        if(timeLeft <= 0) {
            clearInterval(timer);
            // Vaqt tugadi - xato deb hisoblaymiz
            saveHistory(false, "Vaqt tugadi");
            wrongAnswers++;
            nextQuestion();
        }
    }, 1000);
}

function selectAnswer(selectedIndex, btnElement) {
    clearInterval(timer);
    const correctIndex = questions[currentQuestionIndex].answer;
    const allBtns = document.querySelectorAll('.option-btn');
    
    // Tugmalarni o'chirish
    allBtns.forEach(b => b.disabled = true);

    let isCorrect = false;

    if(selectedIndex === correctIndex) {
        btnElement.classList.add('correct');
        score += 5;
        correctAnswers++;
        isCorrect = true;
    } else {
        btnElement.classList.add('wrong');
        allBtns[correctIndex].classList.add('correct'); // To'g'risini ko'rsatish
        wrongAnswers++;
        isCorrect = false;
    }

    // Tarixga yozish
    const userChoiceText = questions[currentQuestionIndex].options[selectedIndex];
    saveHistory(isCorrect, userChoiceText);

    setTimeout(nextQuestion, 2000); // 2 sekunddan keyin o'tadi
}

function saveHistory(isCorrect, choice) {
    userQuizHistory.push({
        qIndex: currentQuestionIndex,
        isCorrect: isCorrect,
        choice: choice
    });
}

function nextQuestion() {
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    showScreen('result-section');
    document.getElementById('final-score').innerText = score;
    document.getElementById('correct-count').innerText = correctAnswers;
    document.getElementById('wrong-count').innerText = wrongAnswers;

    // Batafsil tahlilni chiqarish
    const reviewContainer = document.getElementById('review-container');
    reviewContainer.innerHTML = "";

    userQuizHistory.forEach((item, i) => {
        const qData = questions[item.qIndex];
        const correctText = qData.options[qData.answer];
        
        let html = `<div class="review-item ${item.isCorrect ? 'r-correct' : 'r-wrong'}">`;
        html += `<strong>${i+1}. ${qData.q}</strong><br>`;
        
        if(item.isCorrect) {
            html += `<span style="color:#00ff88">Sizning javobingiz: ${item.choice} ✅</span>`;
        } else {
            html += `<span style="color:#e94560">Sizning javobingiz: ${item.choice || 'Belgilanmadi'} ❌</span><br>`;
            html += `<span style="color:#aaa">To'g'ri javob: ${correctText}</span>`;
        }
        html += `</div>`;
        
        reviewContainer.innerHTML += html;
    });
}
