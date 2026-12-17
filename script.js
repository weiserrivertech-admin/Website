// Author: Brandon Stowe
// Date Initalized: 12/16/2026

// Cookie Storage Object:
const cookieStorage = {
    getItem: (key) => {
        const cookie = document.cookie 
            .split('; ')
            .map(cookie => cookie.split('='))
            .reduce((acc, [key, value]) => ({ ...acc, [key.trim()]: value }), {});
        return cookie[key];
    },

    setItem: (key, value) => {
        document.cookie = `${key}=${value}`;
    }
}

// Google Analytics Script:
function loadGoogleAnalytics() {
    if (document.getElementById('googleAnalytics')) return;

    const gID = 'G-H5ECFFDNWK';

    const script = document.createElement('script');
    script.id = 'googleAnalytics';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-WVSWZZMH';
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());

}

// Cookie Banner Script:
const cookieBanner = document.querySelector('.cookie-banner');
//const cookieBtn = document.querySelector('.cookie-btn');
const accept = document.querySelector('.cookie-btn');
const decline = document.querySelector('.cookie-btn-decline');
/*
if (cookieBanner) {
     
}

cookieBtn.addEventListener('click', () => {
    cookieBanner.classList.remove('active');
    localStorage.setItem('cookieBannerDisplayed', 'true');
})

cookieBtn.addEventListener('click', () => {
    cookieBanner.classList.remove('active');
    localStorage.setItem('cookieBannerDisplayed', 'false');
})
*/
const consentStatus = localStorage.getItem('cookieConsent');

if (consentStatus === 'accepted') {
    loadGoogleAnalytics();
} else if (consentStatus !== 'declined') {
    setTimeout(() => {
        if (cookieBanner) {
            cookieBanner.classList.add('active');
        }
    }, 3000);
}

if (accept) {
    accept.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'accepted');
        cookieBanner.classList.remove('active');
        loadGoogleAnalytics();
    });
}

if (decline) {
    decline.addEventListener('click', () => {
        localStorage.setItem('cookieConsent', 'declined');
        cookieBanner.classList.remove('active');
    });
}
