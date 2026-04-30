let activeQuestions = [];

function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function prepareQuestions(questions) {
    return shuffle(questions).map(q => {
        const order = shuffle(q.choices.en.map((_, i) => i));
        return {
            ...q,
            choices: {
                en: order.map(i => q.choices.en[i]),
                zh: order.map(i => q.choices.zh[i]),
            },
            correct: order.indexOf(q.correct),
        };
    });
}

// Game State
let state = {
    difficulty: 'adventurer',
    totalXP: 0,
    currentWorld: 0,
    currentLevel: 0,
    currentQuestion: 0,
    levelXP: 0,
    worldProgress: [0, 0, 0, 0, 0], // levels completed per world
    answered: false
};

// Load saved state
function loadState() {
    const saved = localStorage.getItem('nq-state');
    if (saved) {
        const parsed = JSON.parse(saved);
        Object.assign(state, parsed);
        // Migrate from 4-world to 5-world save
        while (state.worldProgress.length < 5) {
            state.worldProgress.push(0);
        }
        document.getElementById('total-xp').textContent = state.totalXP;
    }
    const lang = localStorage.getItem('nq-lang');
    if (lang) {
        currentLang = lang;
    }
    applyTranslations();
}

function saveState() {
    localStorage.setItem('nq-state', JSON.stringify(state));
}

// Screen management
function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

// Start Game
function startGame(difficulty) {
    state.difficulty = difficulty;
    saveState();
    showWorldMap();
}

// World Map
function showWorldMap() {
    showScreen('world-map');
    updateWorldCards();
}

function updateWorldCards() {
    for (let i = 0; i < 5; i++) {
        const card = document.getElementById(`world-${i}`);
        const progress = document.getElementById(`w${i}-progress`);
        progress.textContent = `${state.worldProgress[i]} / 3`;

        card.classList.remove('locked', 'completed');
        if (i > 0 && state.worldProgress[i - 1] < 3) {
            card.classList.add('locked');
        }
        if (state.worldProgress[i] >= 3) {
            card.classList.add('completed');
        }
    }
}

function enterWorld(worldIndex) {
    if (worldIndex > 0 && state.worldProgress[worldIndex - 1] < 3) {
        alert(t('locked'));
        return;
    }
    state.currentWorld = worldIndex;
    state.currentLevel = state.worldProgress[worldIndex];
    if (state.currentLevel >= 3) {
        state.currentLevel = 0; // replay from start if completed
    }
    state.currentQuestion = 0;
    state.levelXP = 0;
    state.answered = false;
    saveState();
    showLevel();
}

// Level Screen
function showLevel() {
    showScreen('level-screen');
    const world = worlds[state.currentWorld];
    const level = world.levels[state.currentLevel];

    // Update badge
    const badge = document.getElementById('level-badge');
    const types = { learn: t('learn'), battle: t('battle'), boss: t('bossFight') };
    badge.textContent = types[level.type] || level.type;

    // Show lesson if learn type
    const lessonArea = document.getElementById('lesson-area');
    if (level.lesson) {
        lessonArea.innerHTML = level.lesson[currentLang] || level.lesson['en'];
        lessonArea.classList.remove('hidden');
    } else {
        lessonArea.classList.add('hidden');
    }

    activeQuestions = prepareQuestions(level.questions);
    showQuestion();
}

function showQuestion() {
    if (state.currentQuestion >= activeQuestions.length) {
        completeLevel();
        return;
    }

    const q = activeQuestions[state.currentQuestion];
    const questionArea = document.getElementById('question-area');
    const feedbackArea = document.getElementById('feedback-area');
    const hintArea = document.getElementById('hint-area');
    const nextBtn = document.getElementById('next-btn');
    const hintBtn = document.getElementById('hint-btn');

    // Reset state
    feedbackArea.classList.add('hidden');
    feedbackArea.classList.remove('correct', 'wrong');
    hintArea.classList.add('hidden');
    nextBtn.classList.add('hidden');
    hintBtn.classList.remove('hidden');
    state.answered = false;

    const qText = q.q[currentLang] || q.q['en'];
    const choices = q.choices[currentLang] || q.choices['en'];

    let html = `<h4>${qText}</h4><div class="choices">`;
    choices.forEach((choice, i) => {
        html += `<button class="choice-btn" onclick="selectAnswer(${i})" id="choice-${i}">${choice}</button>`;
    });
    html += '</div>';
    questionArea.innerHTML = html;
}

function selectAnswer(index) {
    if (state.answered) return;
    state.answered = true;

    const q = activeQuestions[state.currentQuestion];
    const feedbackArea = document.getElementById('feedback-area');
    const nextBtn = document.getElementById('next-btn');
    const hintBtn = document.getElementById('hint-btn');

    // Update next button text
    const nextBtnText = document.getElementById('next-btn-text');
    if (nextBtnText) nextBtnText.textContent = t('next');

    const isCorrect = index === q.correct;

    // Style the buttons
    document.getElementById(`choice-${index}`).classList.add(isCorrect ? 'correct' : 'wrong');
    if (!isCorrect) {
        document.getElementById(`choice-${q.correct}`).classList.add('correct');
    }

    // Show feedback
    feedbackArea.classList.remove('hidden', 'correct', 'wrong');
    const explain = q.explain[currentLang] || q.explain['en'];
    if (isCorrect) {
        feedbackArea.classList.add('correct');
        feedbackArea.innerHTML = `<strong>${t('correct')}</strong> ${explain}`;
        state.levelXP += q.xp;
        state.totalXP += q.xp;
        document.getElementById('total-xp').textContent = state.totalXP;
    } else {
        feedbackArea.classList.add('wrong');
        feedbackArea.innerHTML = `<strong>${t('incorrect')}</strong> ${explain}`;
        // Give partial XP on adventurer
        if (state.difficulty === 'adventurer') {
            const partial = Math.floor(q.xp / 3);
            state.levelXP += partial;
            state.totalXP += partial;
            document.getElementById('total-xp').textContent = state.totalXP;
        }
    }

    hintBtn.classList.add('hidden');
    nextBtn.classList.remove('hidden');
    saveState();
}

function showHint() {
    const q = activeQuestions[state.currentQuestion];
    const hintArea = document.getElementById('hint-area');

    hintArea.textContent = q.hint[currentLang] || q.hint['en'];
    hintArea.classList.remove('hidden');
}

function nextQuestion() {
    state.currentQuestion++;
    state.answered = false;
    showQuestion();
}

function completeLevel() {
    showScreen('complete-screen');

    // Update text for current language
    document.getElementById('complete-title').textContent = t('levelComplete');
    document.getElementById('complete-xp-text').textContent = t('youEarned');
    document.getElementById('continue-btn-text').textContent = t('continue');

    document.getElementById('xp-earned').textContent = `+${state.levelXP} XP`;

    // Update world progress
    if (state.currentLevel >= state.worldProgress[state.currentWorld]) {
        state.worldProgress[state.currentWorld] = state.currentLevel + 1;
    }

    // Show Junos bonus on boss level
    const junos = document.getElementById('junos-bonus');
    const world = worlds[state.currentWorld];
    const level = world.levels[state.currentLevel];
    if (level.junos) {
        junos.classList.remove('hidden');
        document.getElementById('junos-title').textContent = t('junosUnlocked');
        document.getElementById('junos-text').textContent = level.junos[currentLang] || level.junos['en'];
    } else {
        junos.classList.add('hidden');
    }

    saveState();
}

function resetProgress() {
    if (!confirm(t('resetConfirm'))) return;
    localStorage.removeItem('nq-state');
    state = {
        difficulty: 'adventurer',
        totalXP: 0,
        currentWorld: 0,
        currentLevel: 0,
        currentQuestion: 0,
        levelXP: 0,
        worldProgress: [0, 0, 0, 0, 0],
        answered: false
    };
    document.getElementById('total-xp').textContent = 0;
    showScreen('start-screen');
}

// Check if returning player
function init() {
    loadState();
    if (state.worldProgress.some(p => p > 0)) {
        showWorldMap();
    } else {
        showScreen('start-screen');
    }
}

init();
