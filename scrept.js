 // Timer
    var target_mili_sec = new Date("Oct 30, 2025 12:00:0").getTime();
    function timer() {
        var now_mili_sec = new Date().getTime();
        var remaining_sec = Math.floor((target_mili_sec - now_mili_sec) / 1000);
        var day = Math.floor(remaining_sec / (3600 * 24));
        var hour = Math.floor((remaining_sec % (3600 * 24)) / 3600);
        var min = Math.floor((remaining_sec % 3600) / 60);
        var sec = Math.floor(remaining_sec % 60);
        document.querySelector("#day").innerHTML = day;
        document.querySelector("#hour").innerHTML = hour;
        document.querySelector("#min").innerHTML = min;
        document.querySelector("#sec").innerHTML = sec;
    }
    setInterval(timer, 1000);

    // Translations
    const TRANSLATIONS = {
        en: { logo: "Startup weekend", navHome: "Home", navTechstars: "Techstars", navRegister: "Registeration",navAboutus:"About Us", navResidents:"Residents",
              welcome: "Welcome! To Startup weekend", city: "Sur City", work: "My work about outside space",
              coming: "WE ARE COMING SOON", desc: "Get ready for a weekend full of creativity, innovation, and entrepreneurship at Startup weekend Sur!", days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds", viewWork: "View my work", services: "Services", service1: "Script Writing", service1Desc: "Research and write scripts for different topics that can then be directly recorded for video production", service2: "Video Production", service2Desc: "Record and shoot videos taking into consideration proper settings, followed by production & post-production work", service3: "Curriculum Development", service3Desc: "Develop complete curriculums for various technical topics to produce digital transformative courses", contactTitle: "Let's work together", phone: "Phone", email: "Email", navcopyrtight:"Copyright © 2025 G2RB. All rights reserved." },
        ar: { logo: "ستارت أب ويكند", navHome: "الرئيسية", navTechstars: "تيكستارز", navRegister: "التسجيل", navAboutus:"عننا", navResidents:"المقيمين",
              welcome: "مرحباً بكم في ستارت أب ويكند", city: "مدينة صور", work: "عملي حول الفضاء الخارجي",
              coming: "قريباً جداً", desc: "استعد لعطلة نهاية أسبوع مليئة بالإبداع والابتكار وريادة الأعمال في ستارت أب ويكند صور!", days: "أيام", hours: "ساعات", minutes: "دقائق", seconds: "ثواني", viewWork: "شاهد أعمالي", services: "الخدمات", service1: "كتابة النصوص", service1Desc: "البحث وكتابة النصوص لمواضيع مختلفة يمكن تسجيلها مباشرة لإنتاج الفيديو", service2: "إنتاج الفيديو", service2Desc: "تصوير الفيديو مع مراعاة الإعدادات الصحيحة، يليها العمل على الإنتاج وما بعده", service3: "تطوير المناهج", service3Desc: "تطوير مناهج كاملة لمواضيع تقنية متنوعة لإنتاج دورات رقمية", contactTitle: "دعنا نعمل معاً", phone: "الهاتف", email: "البريد الإلكتروني" ,navcopyrtight:"جميع الحقوق محفوظة © ٢٠٢٥ G2RB." }
    };

    function applyLanguage(lang) {
        const dict = TRANSLATIONS[lang];
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });
    }

    document.querySelectorAll('.lang-switch .lang').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            applyLanguage(lang);
            document.querySelectorAll('.lang-switch .lang').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    applyLanguage('en');
    document.querySelector('.lang-switch .lang[data-lang="en"]').classList.add('active');