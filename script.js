const translations = {
    en: {
        webEyebrow:"WOLDOWN WEB DOWNLOADER",
        webTitle:'Your media.<br><span>One click away.</span>',
        webDescription:"Paste a media link, choose your format and download.",
        urlLabel:"MEDIA URL",
        analyzeButton:"Analyze",
        formatLabel:"FORMAT",
        startDownload:"Start Download",
        pasteFirst:"Paste a link to get started.",
        analyzing:"Analyzing your link...",
        analyzed:"Link analyzed. Choose your format and download.",
        downloading:"Preparing your download. Please wait...",
        downloadReady:"Your download is ready.",
        invalidUrl:"Please enter a valid URL.",
        analyzeError:"Could not analyze this link.",
        downloadError:"Download failed. Please try again.",
        downloadDescription:"Use WOLDOWN directly in your browser. No installation required.",
        downloadButton:"Open Web Downloader",
        navFeatures:"Features",
        navHow:"How it works",
        contact:"Contact",
        eyebrow:"YOUR MEDIA. YOUR CONTROL.",
        heroTitle:'Download<br>Without <span>Limits.</span>',
        heroDescription:"Download your videos and music from one place. Fast, simple, and fully under your control.",
        heroButton:"Download WOLDOWN",
        explore:"Explore",
        heroNote:"Desktop application for Windows",
        featuresEyebrow:"BUILT FOR SIMPLICITY",
        featuresTitle:'Everything you need.<br><span>All in one place.</span>',
        featuresDescription:"No unnecessary complexity. Just the tools you need.",
        feature1Title:"Easy downloads",
        feature1Description:"Paste your link and start downloading. No complicated steps.",
        feature2Title:"Format selection",
        feature2Description:"Choose between MP3, WAV, MP4 and different quality options.",
        feature3Title:"Download history",
        feature3Description:"Find and access your previous downloads with ease.",
        feature4Title:"Built-in media player",
        feature4Description:"Play your downloaded media directly inside the application.",
        howEyebrow:"THREE SIMPLE STEPS",
        howTitle:'Ready in <span>three steps.</span>',
        step1Title:"Paste your link",
        step1Description:"Add the link of the content you want to download.",
        step2Title:"Choose your format",
        step2Description:"Select your preferred format and quality.",
        step3Title:"Start downloading",
        step3Description:"Your content is ready. That's all.",
        downloadEyebrow:"READY WHEN YOU ARE",
        downloadTitle:'Ready to<br><span>download?</span>',
        downloadDescription:"Get WOLDOWN on your computer and start using it.",
        downloadButton:"Download for Windows",
        footerTagline:"Download Without Limits."
    },
    tr: {
        webEyebrow:"WOLDOWN WEB İNDİRİCİ",
        webTitle:'Medyan.<br><span>Tek tık uzağında.</span>',
        webDescription:"Medya bağlantını yapıştır, formatını seç ve indir.",
        urlLabel:"MEDYA BAĞLANTISI",
        analyzeButton:"Analiz Et",
        formatLabel:"FORMAT",
        startDownload:"İndirmeyi Başlat",
        pasteFirst:"Başlamak için bir bağlantı yapıştır.",
        analyzing:"Bağlantı analiz ediliyor...",
        analyzed:"Bağlantı analiz edildi. Formatını seçip indirebilirsin.",
        downloading:"İndirme hazırlanıyor. Lütfen bekle...",
        downloadReady:"İndirmen hazır.",
        invalidUrl:"Lütfen geçerli bir bağlantı gir.",
        analyzeError:"Bu bağlantı analiz edilemedi.",
        downloadError:"İndirme başarısız. Tekrar dene.",
        downloadDescription:"WOLDOWN'u doğrudan tarayıcında kullan. Kurulum gerekmez.",
        downloadButton:"Web İndiriciyi Aç",
        navFeatures:"Özellikler",
        navHow:"Nasıl çalışır?",
        contact:"İletişim",
        eyebrow:"MEDYAN. KONTROLÜNDE.",
        heroTitle:'Sınırsız<br><span>İndirme.</span>',
        heroDescription:"Video ve müziklerini tek bir yerden indir. Hızlı, basit ve tamamen senin kontrolünde.",
        heroButton:"WOLDOWN'u İndir",
        explore:"Keşfet",
        heroNote:"Windows masaüstü uygulaması",
        featuresEyebrow:"SADELİK İÇİN TASARLANDI",
        featuresTitle:'İhtiyacın olan her şey.<br><span>Tek bir yerde.</span>',
        featuresDescription:"Gereksiz karmaşa yok. Sadece ihtiyacın olan araçlar.",
        feature1Title:"Kolay indirme",
        feature1Description:"Bağlantını yapıştır ve indirmeye başla. Karmaşık adımlar yok.",
        feature2Title:"Format seçimi",
        feature2Description:"MP3, WAV, MP4 ve farklı kalite seçenekleri arasından seçim yap.",
        feature3Title:"İndirme geçmişi",
        feature3Description:"Önceki indirmelerine kolayca ulaş.",
        feature4Title:"Dahili medya oynatıcı",
        feature4Description:"İndirdiğin medyaları doğrudan uygulama içinde oynat.",
        howEyebrow:"ÜÇ BASİT ADIM",
        howTitle:'Üç adımda <span>hazırsın.</span>',
        step1Title:"Bağlantını yapıştır",
        step1Description:"İndirmek istediğin içeriğin bağlantısını ekle.",
        step2Title:"Formatını seç",
        step2Description:"İstediğin formatı ve kaliteyi belirle.",
        step3Title:"İndirmeye başla",
        step3Description:"İçeriğin hazır. Hepsi bu kadar.",
        downloadEyebrow:"HAZIR OLDUĞUNDA",
        downloadTitle:'İndirmeye<br><span>hazır mısın?</span>',
        downloadDescription:"WOLDOWN'u bilgisayarına kur ve kullanmaya başla.",
        downloadButton:"Windows için indir",
        footerTagline:"Sınırsız İndirme."
    }
};

function setLanguage(language) {
    const lang = translations[language] ? language : "en";
    const dictionary = translations[lang];

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
            element.innerHTML = dictionary[key];
        }
    });

    localStorage.setItem("woldown-language", lang);

    const selector = document.getElementById("languageSelect");
    if (selector) selector.value = lang;
}

document.addEventListener("DOMContentLoaded", () => {
    const selector = document.getElementById("languageSelect");

    if (selector) {
        selector.addEventListener("change", event => {
            setLanguage(event.target.value);
        });
    }

    const saved = localStorage.getItem("woldown-language") || "en";
    setLanguage(saved);
});

/* Falling purple stars */
(() => {
    const canvas = document.createElement("canvas");
    canvas.id = "starCanvas";
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    let stars = [];
    let width = 0;
    let height = 0;

    function resize() {
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        const count = Math.min(95, Math.floor(width / 13));
        stars = Array.from({length:count}, () => ({
            x:Math.random()*width,
            y:Math.random()*height,
            size:Math.random()*1.7+.5,
            speed:Math.random()*.55+.18,
            drift:(Math.random()-.5)*.35,
            opacity:Math.random()*.55+.2,
            phase:Math.random()*Math.PI*2
        }));
    }

    function animate(time) {
        ctx.clearRect(0,0,width,height);

        stars.forEach(star => {
            star.y += star.speed;
            star.x += star.drift;

            if (star.y > height+5) {
                star.y = -5;
                star.x = Math.random()*width;
            }

            if (star.x < -5) star.x = width+5;
            if (star.x > width+5) star.x = -5;

            const twinkle = .65 + Math.sin(time*.0015+star.phase)*.35;

            ctx.beginPath();
            ctx.fillStyle = `rgba(190,145,255,${star.opacity*twinkle})`;
            ctx.arc(star.x,star.y,star.size,0,Math.PI*2);
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    window.addEventListener("resize",resize);
    resize();
    requestAnimationFrame(animate);
})();






