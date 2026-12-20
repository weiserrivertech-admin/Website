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
        document.cookie = `${key}=${value}; path=/; max-age=31536000; SameSite=Strict`; 
    }
}

// Cookie Banner Script:
const cookieBanner = document.querySelector('.cookie-banner');
//const cookieBtn = document.querySelector('.cookie-btn');
const acceptAll = document.querySelector('.cookie-btn');
const necessaryOnly = document.querySelector('.cookie-btn-decline');


acceptAll.addEventListener('click', () => {
    cookieBanner.classList.remove('active');
    cookieStorage.setItem('cookieBannerDisplayedAll', 'all');
})

necessaryOnly.addEventListener('click', () => {
    cookieBanner.classList.remove('active');
    cookieStorage.setItem('cookieBannerDisplayedNecessary', 'necessaryOnly');
})

const consentStatus = cookieStorage.getItem('cookieBannerDisplayed');

if (consentStatus === 'all') {
    // Load all cookies
    gtag('consent', 'update', {
        'ad_storage': 'granted',
        'ad_user_data': 'granted',
        'ad_personalization': 'granted',
        'analytics_storage': 'granted'
    });

    cookieBanner.classList.remove('active');

} else if (consentStatus === 'necessaryOnly') {
    // Load only necessary cookies
    gtag('consent', 'update', {
        'ad_storage': 'denied',
        'ad_user_data': 'denied',
        'ad_personalization': 'denied',
        'analytics_storage': 'denied'
    });

    cookieBanner.classList.remove('active');

} else {
    // Display cookie banner
    setTimeout(() => {
        if (cookieBanner) {
            cookieBanner.classList.add('active');
        }
    }, 3000);

}

/*
if (consentStatus === 'accepted') {
    loadGoogleAnalytics();
} else {}
*/
/*
if (consentStatus !== 'declined') {
    setTimeout(() => {
        if (cookieBanner) {
            cookieBanner.classList.add('active');
        }
    }, 3000);
}




if (accept) {
    accept.addEventListener('click', () => {
        cookieStorage.setItem('cookieConsent', 'accepted');

            //loadGoogleAnalytics();
    });
}

if (decline) {
    decline.addEventListener('click', () => {
        cookieStorage.setItem('cookieConsent', 'declined');
        cookieBanner.classList.remove('active');
    });
}

*/
