// Cookie consent: Google Analytics is only loaded after explicit opt-in (AVG/GDPR).
(function () {
    var GA_ID = 'G-68QHSCBPXY';
    var STORAGE_KEY = 'cookie-consent';

    function loadAnalytics() {
        if (window.__gaLoaded) return;
        window.__gaLoaded = true;

        var script = document.createElement('script');
        script.async = true;
        script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
        document.head.appendChild(script);

        window.dataLayer = window.dataLayer || [];
        function gtag() { dataLayer.push(arguments); }
        window.gtag = gtag;
        gtag('js', new Date());
        gtag('config', GA_ID);
    }

    function saveChoice(choice) {
        try { localStorage.setItem(STORAGE_KEY, choice); } catch (e) { /* storage blocked */ }
    }

    function readChoice() {
        try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
    }

    function showBanner() {
        var banner = document.createElement('div');
        banner.className = 'cookie-banner';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-label', 'Cookiestemming');

        var text = document.createElement('p');
        text.textContent = 'Deze website gebruikt Google Analytics om het bezoek te analyseren. Hiervoor vragen wij uw toestemming. ';
        var link = document.createElement('a');
        link.href = 'privacy.html';
        link.textContent = 'Lees onze privacyverklaring';
        text.appendChild(link);
        banner.appendChild(text);

        var actions = document.createElement('div');
        actions.className = 'cookie-banner-actions';

        var accept = document.createElement('button');
        accept.type = 'button';
        accept.className = 'btn';
        accept.textContent = 'Accepteren';
        accept.addEventListener('click', function () {
            saveChoice('granted');
            loadAnalytics();
            banner.remove();
        });

        var deny = document.createElement('button');
        deny.type = 'button';
        deny.className = 'btn btn-outline';
        deny.textContent = 'Weigeren';
        deny.addEventListener('click', function () {
            saveChoice('denied');
            banner.remove();
        });

        actions.appendChild(accept);
        actions.appendChild(deny);
        banner.appendChild(actions);
        document.body.appendChild(banner);
    }

    var choice = readChoice();
    if (choice === 'granted') {
        loadAnalytics();
    } else if (choice !== 'denied') {
        showBanner();
    }
})();
