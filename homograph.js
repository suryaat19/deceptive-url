(function() {
    const hostname = window.location.hostname.toLowerCase();
    console.log("Homograph checking: ", hostname);

    const isPunycode = hostname.startsWith('xn--') || hostname.includes('.xn--');
    const hasLatin = /[a-z]/.test(hostname);
    const hasCyrillic = /[\u0400-\u04FF]/.test(hostname);
    const hasGreek = /[\u0370-\u03FF]/.test(hostname);
    const hasCombiningMarks = /[\u0300-\u036F]/.test(hostname);

    if (isPunycode || (hasLatin && (hasCyrillic || hasGreek || hasCombiningMarks))) {
        console.warn("Potential Homograph detected!");
        showWarning("This URL contains multiple scripts.");
    }

    function showWarning(msg) {
        const banner = document.createElement('div');
        banner.id = "homograph-alert-banner";
        Object.assign(banner.style, {
            height: '25px',
            backgroundColor: '#8c2f45',
            color: 'white',
            textAlign: 'center',
            fontSize: '14px',
            lineHeight: '25px',
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            zIndex: '2147483647',
            fontWeight: 'semi-bold',
            fontFamily: 'sans-serif',
            //boxShadow: '0 2px 10px rgba(0,0,0,0.5)'
        });
        banner.innerText = msg;

        if (document.body) {
            document.body.prepend(banner);
            document.body.style.marginTop = '25px';
        }
    }
})();
