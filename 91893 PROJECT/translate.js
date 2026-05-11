function googleTranslateElementInit() {
        new google.translate.TranslateElement(
            {pageLanguage:'en'},
            'google_translate_element'
        );
    }
function toggleTranslate() { 
    var box = document.getElementById('translateBox');
    if (box.style.display === 'none' || box.style.display === '') {
        box.style.display ='block';
    } else {
        box.style.display ='none';
    }
}

