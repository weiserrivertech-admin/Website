// Author: Brandon Stowe
// Date Initalized: 12/16/2026
// Date Revamped: 12/20/2026

// Variable Configuration

const cookieBanner = document.querySelector('.cookie-banner');
const acceptAll = document.querySelector('#cookie-all');
const necessaryOnly = document.querySelector('#cookie-necessary');

// Function to set a cookie
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }

const cookieStorage = {
    getItem: (key) => {
        const cookie = document.cookie
            .split(';')
            .map(row => row.split('='))
            .reduce((acc, [key, value]) => ({ ...acc, [key.trim()]: value }), {});
        return cookie[key];
    },

    setItem: (key, value) => {
        document.cookie = `${key}=${value}; path=/; max-age=31536000; SameSite=Strict; Secure`; // 1 year
    }

};

// Show Banner
if (!cookieStorage.getItem('cookieConsent')) {
    setTimeout(() => {
        if (cookieBanner) {
            cookieBanner.classList.add('active');
        }
    }, 3000);
}

// Accept All
if (acceptAll) {
    acceptAll.addEventListener('click', () => {
        cookieStorage.setItem('cookieConsent', 'all');
        if (cookieBanner) cookieBanner.classList.remove('active');

        gtag('consent', 'update', {
            'ad_storage': 'granted',
            'ad_user_data': 'granted',
            'ad_personalization': 'granted',
            'analytics_storage': 'granted'
        });
    });

}

// Necessary Only
if (necessaryOnly) {
    necessaryOnly.addEventListener('click', () => {
        cookieStorage.setItem('cookieConsent', 'necessary');
        if (cookieBanner) cookieBanner.classList.remove('active');

        gtag('consent', 'update', {
            'ad_storage': 'denied',
            'ad_user_data': 'denied',
            'ad_personalization': 'denied',
            'analytics_storage': 'denied',
        });
    });
}