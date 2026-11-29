(function () {
  'use strict';
  var doc = document;
  var root = doc.documentElement;
  var TITLE = { ja: '送信完了｜下鴨邸宅', en: 'Thank you | Shimogamo Residence' };
  var langButtons = doc.querySelectorAll('[data-set-lang]');

  function setLang(lang, save) {
    if (lang !== 'ja' && lang !== 'en') lang = 'ja';
    root.lang = lang;
    doc.title = TITLE[lang];
    for (var i = 0; i < langButtons.length; i++) {
      langButtons[i].setAttribute('aria-pressed', langButtons[i].getAttribute('data-set-lang') === lang ? 'true' : 'false');
    }
    if (save) { try { localStorage.setItem('lang', lang); } catch (e) {} }
  }

  // 言語は <head> のインラインスクリプトが描画前に決めて root.lang に入れてある
  setLang(root.lang, false);
  for (var i = 0; i < langButtons.length; i++) {
    langButtons[i].addEventListener('click', function (e) {
      setLang(e.currentTarget.getAttribute('data-set-lang'), true);
    });
  }

  // ご用件(?type=)に合う文面だけ出す。viewing / brochure / question 以外は viewing
  var type = new URLSearchParams(location.search).get('type');
  if (type !== 'brochure' && type !== 'question') type = 'viewing';
  var variants = doc.querySelectorAll('[data-thanks-type]');
  for (var j = 0; j < variants.length; j++) {
    variants[j].hidden = variants[j].getAttribute('data-thanks-type') !== type;
  }
})();
