// Contact form: submits to Formspree once configured. Until then (placeholder
// endpoint) it falls back to opening a pre-filled e-mail, so the form always works.
(function () {
    var form = document.querySelector('.contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
        if (form.action.indexOf('YOUR_FORM_ID') === -1) return;

        e.preventDefault();
        var data = new FormData(form);
        var lines = [
            'Naam: ' + (data.get('naam') || ''),
            'E-mail: ' + (data.get('email') || ''),
            'Telefoon: ' + (data.get('telefoon') || ''),
            '',
            data.get('bericht') || ''
        ];
        var subject = encodeURIComponent('Bericht via rattenbestrijding-groningen.nl');
        var body = encodeURIComponent(lines.join('\n'));
        window.location.href = 'mailto:rolf@rattenbestrijding-groningen.nl?subject=' + subject + '&body=' + body;
    });
})();
