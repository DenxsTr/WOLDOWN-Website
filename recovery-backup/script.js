const translations = {
    en: {
        navFeatures:"Features",navHow:"How it works",contact:"Contact",navDownload:"Download ↗",
        eyebrow:"YOUR MEDIA. YOUR CONTROL.",
        heroTitle:'Download<br>Without <span>Limits.</span>',
        heroDescription:"Download your videos and music from one place. Fast, simple, and fully under your control.",
        heroButton:"Download WOLDOWN",explore:"Explore",heroNote:"Desktop application for Windows",
        featuresEyebrow:"BUILT FOR SIMPLICITY",
        featuresTitle:'Everything you need.<br><span>All in one place.</span>',
        featuresDescription:"No unnecessary complexity. Just the tools you need.",
        feature1Title:"Easy downloads",feature1Description:"Paste your link and start downloading. No complicated steps.",
        feature2Title:"Format selection",feature2Description:"Choose between MP3, WAV, MP4 and different quality options.",
        feature3Title:"Download history",feature3Description:"Find and access your previous downloads with ease.",
        feature4Title:"Built-in media player",feature4Description:"Play your downloaded media directly inside the application.",
        howEyebrow:"THREE SIMPLE STEPS",howTitle:'Ready in <span>three steps.</span>',
        step1Title:"Paste your link",step1Description:"Add the link of the content you want to download.",
        step2Title:"Choose your format",step2Description:"Select your preferred format and quality.",
        step3Title:"Start downloading",step3Description:"Your content is ready. That's all.",
        downloadEyebrow:"READY WHEN YOU ARE",downloadTitle:'Ready to<br><span>download?</span>',
        downloadDescription:"Get WOLDOWN on your computer and start using it.",
        downloadButton:"Download for Windows",footerTagline:"Download Without Limits."
    },
    tr: {
        navFeatures:"Özellikler",navHow:"Nasıl çalışır?",contact:"İletişim",navDownload:"İndir ↗",
        eyebrow:"MEDYAN. KONTROLÜNDE.",
        heroTitle:'Sınırsız<br><span>İndirme.</span>',
        heroDescription:"Video ve müziklerini tek bir yerden indir. Hızlı, basit ve tamamen senin kontrolünde.",
        heroButton:"WOLDOWN'u İndir",explore:"Keşfet",heroNote:"Windows masaüstü uygulaması",
        featuresEyebrow:"SADELİK İÇİN TASARLANDI",
        featuresTitle:'İhtiyacın olan her şey.<br><span>Tek bir yerde.</span>',
        featuresDescription:"Gereksiz karmaşa yok. Sadece ihtiyacın olan araçlar.",
        feature1Title:"Kolay indirme",feature1Description:"Bağlantını yapıştır ve indirmeye başla. Karmaşık adımlar yok.",
        feature2Title:"Format seçimi",feature2Description:"MP3, WAV, MP4 ve farklı kalite seçenekleri arasından seçim yap.",
        feature3Title:"İndirme geçmişi",feature3Description:"Önceki indirmelerine kolayca ulaş.",
        feature4Title:"Dahili medya oynatıcı",feature4Description:"İndirdiğin medyaları doğrudan uygulama içinde oynat.",
        howEyebrow:"ÜÇ BASİT ADIM",howTitle:'Üç adımda <span>hazırsın.</span>',
        step1Title:"Bağlantını yapıştır",step1Description:"İndirmek istediğin içeriğin bağlantısını ekle.",
        step2Title:"Formatını seç",step2Description:"İstediğin formatı ve kaliteyi belirle.",
        step3Title:"İndirmeye başla",step3Description:"İçeriğin hazır. Hepsi bu kadar.",
        downloadEyebrow:"HAZIR OLDUĞUNDA",downloadTitle:'İndirmeye<br><span>hazır mısın?</span>',
        downloadDescription:"WOLDOWN'u bilgisayarına kur ve kullanmaya başla.",
        downloadButton:"Windows için indir",footerTagline:"Sınırsız İndirme."
    }
};

const languageSelect = document.getElementById("languageSelect");

function setLanguage(language) {
    const dictionary = translations[language] || translations.en;
    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (dictionary[key]) element.innerHTML = dictionary[key];
    });

    localStorage.setItem("woldown-language", language);
}

languageSelect.addEventListener("change", event => {
    setLanguage(event.target.value);
});

const savedLanguage = localStorage.getItem("woldown-language") || "en";
languageSelect.value = savedLanguage;
setLanguage(savedLanguage);

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".feature-card,.step,.section-heading").forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(18px)";
    element.style.transition = "opacity .6s ease, transform .6s ease";
    observer.observe(element);
});

const style = document.createElement("style");
style.textContent = ".visible{opacity:1!important;transform:translateY(0)!important}";
document.head.appendChild(style);

// WOLDOWN FALLING PARTICLES
(function () {
    if (document.getElementById('particle-layer')) return;

    const globalLayer = document.createElement('div');
    globalLayer.id = 'particle-layer';
    document.body.appendChild(globalLayer);

    function createParticles(container, count) {
        for (let i = 0; i < count; i++) {
            const particle = document.createElement('span');
            particle.className = 'falling-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (7 + Math.random() * 12) + 's';
            particle.style.animationDelay = (-Math.random() * 18) + 's';
            const size = 2 + Math.random() * 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            container.appendChild(particle);
        }
    }

    createParticles(globalLayer, 38);

    const hero = document.querySelector('.hero-visual');
    if (hero) {
        createParticles(hero, 16);
    }
})();
