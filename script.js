const translations = {
    en: {
        home: "Home",
        about: "About",
        skills: "Skills",
        projects: "Projects",
        contact: "Contact",
        hello: "Hello, I'm",
        role: "Python & Web Developer",
        hero_desc: "Professional developer specializing in Python, Web Development, and Linux environments. Building robust and scalable solutions.",
        hire_me: "Hire Me",
        about_me: "About Me",
        age_title: "Age",
        years: "Years",
        about_desc: "I am a passionate 20-year-old software developer with a deep love for coding and technology. My journey involves mastering Python for backend logic, creating stunning web interfaces, and optimizing workflows using Linux. I strive for clean code and efficient performance.",
        my_skills: "My Skills",
        python_desc: "Backend development, Scripting, Automation.",
        web_dev: "Web Dev",
        web_desc: "HTML, CSS, JavaScript, Modern Frameworks.",
        linux_desc: "System Administration, Bash Scripting, Terminal.",
        proj1_title: "Automation Bot",
        proj1_desc: "A Python script to automate daily tasks and file management.",
        proj2_title: "E-Commerce Site",
        proj2_desc: "Full-stack web application built with Django and React.",
        proj3_title: "Linux Tool",
        proj3_desc: "CLI tool for system monitoring and resource management.",
        form_name: "Your Name",
        form_email: "Your Email",
        form_message: "Your Message",
        send_msg: "Send Message",
        rights: "All Rights Reserved."
    },
    ar: {
        home: "الرئيسية",
        about: "عني",
        skills: "مهاراتي",
        projects: "مشاريعي",
        contact: "تواصل معي",
        hello: "مرحباً، أنا",
        role: "مطور بايثون وويب",
        hero_desc: "مطور محترف متخصص في بايثون، تطوير الويب، وبيئات لينكس. أقوم ببناء حلول قوية وقابلة للتطوير.",
        hire_me: "وظفني",
        about_me: "نبذة عني",
        age_title: "العمر",
        years: "سنة",
        about_desc: "أنا مطور برمجيات شغوف أبلغ من العمر 20 عاماً ولدي حب عميق للبرمجة والتكنولوجيا. رحلتي تتضمن إتقان بايثون للمنطق الخلفي، إنشاء واجهات ويب مذهلة، وتحسين سير العمل باستخدام لينكس. أسعى دائماً لكتابة كود نظيف وأداء فعال.",
        my_skills: "مهاراتي",
        python_desc: "تطوير الخلفية، السكربتات، الأتمتة.",
        web_dev: "تطوير الويب",
        web_desc: "HTML, CSS, JavaScript, أطر العمل الحديثة.",
        linux_desc: "إدارة الأنظمة، سكربتات باش، التيرمينال.",
        proj1_title: "بوت الأتمتة",
        proj1_desc: "سكربت بايثون لأتمتة المهام اليومية وإدارة الملفات.",
        proj2_title: "متجر إلكتروني",
        proj2_desc: "تطبيق ويب متكامل مبني باستخدام جانغو ورياكت.",
        proj3_title: "أداة لينكس",
        proj3_desc: "أداة سطر أوامر لمراقبة النظام وإدارة الموارد.",
        form_name: "الاسم",
        form_email: "البريد الإلكتروني",
        form_message: "الرسالة",
        send_msg: "إرسال الرسالة",
        rights: "جميع الحقوق محفوظة."
    }
};

// Initialize AOS
AOS.init({
    duration: 1000,
    once: true,
    offset: 100
});

const langBtn = document.getElementById('lang-btn');
const langText = document.getElementById('lang-text');
const body = document.body;

let currentLang = 'en';

langBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    updateLanguage();
});

function updateLanguage() {
    // Update Text Content
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[currentLang][key]) {
            el.textContent = translations[currentLang][key];
        }
    });

    // Update Button Text
    langText.textContent = currentLang === 'en' ? 'عربي' : 'English';

    // Update Direction and Font
    if (currentLang === 'ar') {
        body.classList.add('rtl');
        document.documentElement.lang = 'ar';
    } else {
        body.classList.remove('rtl');
        document.documentElement.lang = 'en';
    }
}