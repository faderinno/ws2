function checkBrowser() {
    
    const userAgent = navigator.userAgent;

    // jos selain on mozilla
    if (userAgent.includes("Firefox")) {
        // mene  Mozilla testi sivulle
        window.location.href = "mozilla.html";
    } else {
        // mene toinen nettiselain
        window.location.href = "other.html";
    }
}