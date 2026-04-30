const translations = {
    en: {
        appTitle: "Network Quest",
        heroTitle: "Welcome, Network Adventurer!",
        heroDesc: "Master the foundations of networking through 5 worlds of challenges. Learn about OSI layers, Ethernet, IP addressing, transport protocols, and Juniper Junos OS -- all through interactive quests!",
        diffTitle: "Choose Your Difficulty",
        advTitle: "Adventurer",
        advDesc: "More hints, multiple choice, forgiving",
        warTitle: "Warrior",
        warDesc: "Fewer hints, some open-ended",
        legTitle: "Legend",
        legDesc: "Minimal hints, scenario-based",
        mapTitle: "World Map",
        w0Title: "The Foundation",
        w0Desc: "OSI & TCP/IP Models",
        w1Title: "The Local Village",
        w1Desc: "Ethernet & MAC Addresses",
        w2Title: "The Addressing Kingdom",
        w2Desc: "IPv4 & IPv6",
        w3Title: "The Transport Highway",
        w3Desc: "TCP & UDP",
        w4Title: "The Juniper Grove",
        w4Desc: "Junos OS Fundamentals",
        backToMap: "\u2190 Back to Map",
        showHint: "Show Hint",
        next: "Next \u2192",
        levelComplete: "Level Complete!",
        youEarned: "You earned",
        junosUnlocked: "Junos Connection Unlocked!",
        continue: "Continue",
        learn: "Learn",
        battle: "Battle",
        bossFight: "Boss Fight",
        langToggle: "\u4e2d\u6587",
        correct: "Correct!",
        incorrect: "Not quite.",
        locked: "Complete the previous world first!",
        resetBtn: "Reset Progress",
        resetConfirm: "Reset all progress? This will erase your XP and start you over from the beginning.",
    },
    zh: {
        appTitle: "\u7f51\u7edc\u63a2\u9669",
        heroTitle: "\u6b22\u8fce\uff0c\u7f51\u7edc\u63a2\u9669\u5bb6\uff01",
        heroDesc: "\u901a\u8fc75\u4e2a\u4e16\u754c\u7684\u6311\u6218\u6765\u638c\u63e1\u7f51\u7edc\u57fa\u7840\u77e5\u8bc6\u3002\u5b66\u4e60OSI\u5c42\u6b21\u3001\u4ee5\u592a\u7f51\u3001IP\u5730\u5740\u3001\u4f20\u8f93\u534f\u8bae\u548cJuniper Junos OS\u2014\u2014\u5168\u90e8\u901a\u8fc7\u4e92\u52a8\u4efb\u52a1\u5b8c\u6210\uff01",
        diffTitle: "\u9009\u62e9\u96be\u5ea6",
        advTitle: "\u63a2\u9669\u5bb6",
        advDesc: "\u66f4\u591a\u63d0\u793a\uff0c\u9009\u62e9\u9898\uff0c\u5bb9\u9519\u7387\u9ad8",
        warTitle: "\u6218\u58eb",
        warDesc: "\u8f83\u5c11\u63d0\u793a\uff0c\u90e8\u5206\u5f00\u653e\u9898",
        legTitle: "\u4f20\u5947",
        legDesc: "\u6700\u5c11\u63d0\u793a\uff0c\u573a\u666f\u9898",
        mapTitle: "\u4e16\u754c\u5730\u56fe",
        w0Title: "\u57fa\u77f3",
        w0Desc: "OSI\u548cTCP/IP\u6a21\u578b",
        w1Title: "\u672c\u5730\u6751\u5e84",
        w1Desc: "\u4ee5\u592a\u7f51\u548cMAC\u5730\u5740",
        w2Title: "\u5730\u5740\u738b\u56fd",
        w2Desc: "IPv4\u548cIPv6",
        w3Title: "\u4f20\u8f93\u9ad8\u901f\u516c\u8def",
        w3Desc: "TCP\u548cUDP",
        w4Title: "\u677e\u67cf\u4e4b\u6797",
        w4Desc: "Junos OS\u57fa\u7840",
        backToMap: "\u2190 \u8fd4\u56de\u5730\u56fe",
        showHint: "\u663e\u793a\u63d0\u793a",
        next: "\u4e0b\u4e00\u9898 \u2192",
        levelComplete: "\u5173\u5361\u5b8c\u6210\uff01",
        youEarned: "\u4f60\u83b7\u5f97\u4e86",
        junosUnlocked: "Junos\u5173\u8054\u5df2\u89e3\u9501\uff01",
        continue: "\u7ee7\u7eed",
        learn: "\u5b66\u4e60",
        battle: "\u6311\u6218",
        bossFight: "Boss\u6218",
        langToggle: "EN",
        correct: "\u6b63\u786e\uff01",
        incorrect: "\u4e0d\u5bf9\u54e6\u3002",
        locked: "\u8bf7\u5148\u5b8c\u6210\u524d\u4e00\u4e2a\u4e16\u754c\uff01",
        resetBtn: "\u91cd\u7f6e\u8fdb\u5ea6",
        resetConfirm: "\u91cd\u7f6e\u6240\u6709\u8fdb\u5ea6\uff1f\u8fd9\u5c06\u6e05\u9664\u4f60\u7684XP\u5e76\u4ece\u5934\u5f00\u59cb\u3002",
    }
};

let currentLang = 'en';

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    applyTranslations();
    localStorage.setItem('nq-lang', currentLang);
}

function t(key) {
    return translations[currentLang][key] || translations['en'][key] || key;
}

function applyTranslations() {
    document.getElementById('app-title').textContent = t('appTitle');
    document.getElementById('hero-title').textContent = t('heroTitle');
    document.getElementById('hero-desc').textContent = t('heroDesc');
    document.getElementById('diff-title').textContent = t('diffTitle');
    document.getElementById('diff-adv-title').textContent = t('advTitle');
    document.getElementById('diff-adv-desc').textContent = t('advDesc');
    document.getElementById('diff-war-title').textContent = t('warTitle');
    document.getElementById('diff-war-desc').textContent = t('warDesc');
    document.getElementById('diff-leg-title').textContent = t('legTitle');
    document.getElementById('diff-leg-desc').textContent = t('legDesc');
    document.getElementById('map-title').textContent = t('mapTitle');
    document.getElementById('w0-title').textContent = t('w0Title');
    document.getElementById('w0-desc').textContent = t('w0Desc');
    document.getElementById('w1-title').textContent = t('w1Title');
    document.getElementById('w1-desc').textContent = t('w1Desc');
    document.getElementById('w2-title').textContent = t('w2Title');
    document.getElementById('w2-desc').textContent = t('w2Desc');
    document.getElementById('w3-title').textContent = t('w3Title');
    document.getElementById('w3-desc').textContent = t('w3Desc');
    document.getElementById('w4-title').textContent = t('w4Title');
    document.getElementById('w4-desc').textContent = t('w4Desc');
    document.getElementById('back-map-btn').textContent = t('backToMap');
    document.getElementById('hint-btn-text').textContent = t('showHint');
    document.getElementById('lang-toggle').textContent = t('langToggle');
    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) resetBtn.textContent = t('resetBtn');
    document.title = t('appTitle');
}
