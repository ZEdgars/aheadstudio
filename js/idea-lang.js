/* Languages of the idea generator page. Key = English text exactly as in ideagenerator/index.html,
   values = Latvian, Spanish, French, German, Portuguese (Brazil), Italian. The twists themselves are in js/idea-cards.js.
   Starting language: ?lang=es  >  saved choice  >  browser language  >  English. */
(function () {
  var TEXT = {
    "Idea generator — AHEAD Studio": ["Ideju ģenerators — AHEAD Studio", "Generador de ideas — AHEAD Studio", "Générateur d’idées — AHEAD Studio", "Ideengenerator — AHEAD Studio", "Gerador de ideias — AHEAD Studio", "Generatore di idee — AHEAD Studio"],
    "A free tool for workshops and classrooms: every minute, a new twist for your ideas on the big screen.": ["Bezmaksas rīks dizaina darbnīcām un skolām: katru minūti uz lielā ekrāna jauns noteikums tavām idejām.", "Una herramienta gratuita para talleres y clases: cada minuto, un nuevo giro para vuestras ideas en la pantalla grande.", "Un outil gratuit pour les ateliers et les classes : chaque minute, une nouvelle contrainte pour vos idées sur grand écran.", "Ein kostenloses Werkzeug für Workshops und Unterricht: jede Minute ein neuer Dreh für eure Ideen auf der Leinwand.", "Uma ferramenta gratuita para oficinas e salas de aula: a cada minuto, uma nova regra para suas ideias na tela grande.", "Uno strumento gratuito per workshop e scuole: ogni minuto, un nuovo spunto per le vostre idee sul grande schermo."],
    "Idea generator": ["Ideju ģenerators", "Generador de ideas", "Générateur d’idées", "Ideengenerator", "Gerador de ideias", "Generatore di idee"],
    "A new twist for your ideas, every minute": ["Katru minūti jauns noteikums tavām idejām", "Un nuevo giro para vuestras ideas cada minuto", "Une nouvelle contrainte pour vos idées, chaque minute", "Jede Minute ein neuer Dreh für eure Ideen", "Uma nova regra para suas ideias a cada minuto", "Un nuovo spunto per le vostre idee, ogni minuto"],
    "This round, every idea must": ["Šajā kārtā katrai idejai", "En esta ronda, cada idea debe", "Pour ce tour, chaque idée doit", "In dieser Runde muss jede Idee", "Nesta rodada, cada ideia deve", "In questo turno, ogni idea deve"],
    "This round, try this": ["Šajā kārtā pamēģini", "En esta ronda, probad esto", "Pour ce tour, essayez ceci", "Probiert in dieser Runde", "Nesta rodada, experimente", "In questo turno, provate così"],
    "Written by AI": ["Rakstījis MI", "Escrito por IA", "Écrit par l’IA", "Von KI geschrieben", "Escrito por IA", "Scritto dall’IA"],
    "Start": ["Sākt", "Empezar", "Démarrer", "Start", "Começar", "Inizia"],
    "Pause": ["Pauze", "Pausa", "Pause", "Pause", "Pausar", "Pausa"],
    "Continue": ["Turpināt", "Continuar", "Reprendre", "Weiter", "Continuar", "Riprendi"],
    "Next twist": ["Nākamais", "Siguiente", "Suivante", "Nächster Dreh", "Próxima", "Prossimo"],
    "Full screen": ["Pa visu ekrānu", "Pantalla completa", "Plein écran", "Vollbild", "Tela cheia", "Schermo intero"],
    "Exit full screen": ["Aizvērt pilnekrānu", "Salir de pantalla completa", "Quitter le plein écran", "Vollbild beenden", "Sair da tela cheia", "Esci da schermo intero"],
    "Sound off": ["Skaņa izslēgta", "Sin sonido", "Son désactivé", "Ton aus", "Som desligado", "Audio spento"],
    "Sound on": ["Skaņa ieslēgta", "Con sonido", "Son activé", "Ton an", "Som ligado", "Audio acceso"],
    "How to use it": ["Kā lietot", "Cómo se usa", "Mode d’emploi", "So geht’s", "Como usar", "Come si usa"],
    "Put this page on the big screen and agree on one challenge.": ["Atver šo lapu uz lielā ekrāna un vienojieties par vienu izaicinājumu.", "Poned esta página en la pantalla grande y elegid un reto.", "Affichez cette page sur grand écran et choisissez un défi.", "Zeigt diese Seite auf der Leinwand und einigt euch auf eine Aufgabe.", "Abra esta página na tela grande e escolham um desafio.", "Aprite questa pagina sul grande schermo e scegliete una sfida."],
    "Press Start. Everyone writes down as many ideas as they can that fit the twist on the screen.": ["Nospied „Sākt”. Katrs pieraksta pēc iespējas vairāk ideju, kas atbilst noteikumam uz ekrāna.", "Pulsad Empezar. Cada persona apunta todas las ideas que pueda que encajen con el giro de la pantalla.", "Appuyez sur Démarrer. Chacun note un maximum d’idées qui respectent la contrainte à l’écran.", "Drückt Start. Alle notieren so viele Ideen wie möglich, die zum Dreh auf der Leinwand passen.", "Clique em Começar. Cada pessoa anota o máximo de ideias que sigam a regra na tela.", "Premete Inizia. Ognuno scrive quante più idee possibile seguendo lo spunto sullo schermo."],
    "When the marks run out, a new twist appears. Judge the ideas later.": ["Kad svītriņas beidzas, parādās jauns noteikums. Idejas vērtējiet vēlāk.", "Cuando se acaban las marcas, aparece un nuevo giro. Valorad las ideas después.", "Quand les traits ont disparu, une nouvelle contrainte apparaît. Jugez les idées plus tard.", "Sind die Striche weg, kommt ein neuer Dreh. Bewertet die Ideen erst später.", "Quando as marcas acabam, surge uma nova regra. Avaliem as ideias depois.", "Quando le tacche finiscono, appare un nuovo spunto. Valutate le idee più tardi."],
    "Keys: Space starts and pauses, arrows change the twist (press twice to skip the countdown), C copies it, + adds a minute, F opens full screen.": ["Taustiņi: atstarpe sāk un aptur, bultiņas maina noteikumu (nospied divreiz, lai izlaistu atskaiti), C to nokopē, + pieliek minūti, F atver pilnekrānu.", "Teclas: Espacio inicia y pausa, las flechas cambian el giro (pulsa dos veces para saltar la cuenta atrás), C lo copia, + añade un minuto, F abre la pantalla completa.", "Touches : Espace démarre et met en pause, les flèches changent la contrainte (deux fois pour passer le compte à rebours), C la copie, + ajoute une minute, F ouvre le plein écran.", "Tasten: Leertaste startet und pausiert, Pfeile wechseln den Dreh (zweimal drücken überspringt den Countdown), C kopiert ihn, + gibt eine Minute dazu, F öffnet das Vollbild.", "Teclas: Espaço inicia e pausa, as setas mudam a regra (pressione duas vezes para pular a contagem), C copia, + adiciona um minuto, F abre a tela cheia.", "Tasti: Spazio avvia e mette in pausa, le frecce cambiano lo spunto (due volte per saltare il conto alla rovescia), C lo copia, + aggiunge un minuto, F apre lo schermo intero."],
    "Some twists may be written by AI (Google Gemini).": ["Dažus noteikumus var būt rakstījis MI (Google Gemini).", "Algunos giros pueden estar escritos por IA (Google Gemini).", "Certaines contraintes peuvent être écrites par l’IA (Google Gemini).", "Manche Ideen können von KI (Google Gemini) geschrieben sein.", "Algumas regras podem ser escritas por IA (Google Gemini).", "Alcuni spunti possono essere scritti dall’IA (Google Gemini)."],
    "Remove one minute": ["Noņemt vienu minūti", "Quitar un minuto", "Retirer une minute", "Eine Minute abziehen", "Remover um minuto", "Togli un minuto"],
    "Add one minute": ["Pielikt vienu minūti", "Añadir un minuto", "Ajouter une minute", "Eine Minute hinzufügen", "Adicionar um minuto", "Aggiungi un minuto"],
    "Copy idea": ["Kopēt ideju", "Copiar idea", "Copier l’idée", "Idee kopieren", "Copiar ideia", "Copia idea"],
    "Copy all": ["Kopēt visas", "Copiar todas", "Tout copier", "Alle kopieren", "Copiar todas", "Copia tutte"],
    "Copy link": ["Kopēt saiti", "Copiar enlace", "Copier le lien", "Link kopieren", "Copiar link", "Copia link"],
    "Copied!": ["Nokopēts!", "¡Copiado!", "Copié !", "Kopiert!", "Copiado!", "Copiato!"],
    "Earlier ideas": ["Iepriekšējās idejas", "Ideas anteriores", "Idées précédentes", "Frühere Ideen", "Ideias anteriores", "Idee precedenti"],
    "Language": ["Valoda", "Idioma", "Langue", "Sprache", "Idioma", "Lingua"],
    "Back to top": ["Uz augšu", "Volver arriba", "Haut de page", "Nach oben", "Voltar ao topo", "Torna su"],
    "Contact": ["Kontakti", "Contacto", "Contact", "Kontakt", "Contato", "Contatti"],
    "Explore": ["Navigācija", "Explorar", "Explorer", "Entdecken", "Explorar", "Esplora"],
    "Related": ["Saistītais", "Relacionado", "Liens", "Links", "Relacionados", "Link utili"],
    "About": ["Par mums", "Sobre nosotros", "À propos", "Über uns", "Sobre", "Chi siamo"],
    "Services": ["Pakalpojumi", "Servicios", "Services", "Leistungen", "Serviços", "Servizi"],
    "Projects": ["Projekti", "Proyectos", "Projets", "Projekte", "Projetos", "Progetti"],
    "Partners": ["Sadarbības partneri", "Socios", "Partenaires", "Partner", "Parceiros", "Partner"],
    "Service Design. Product Innovation.": ["Pakalpojumu dizains. Produktu inovācijas.", "Diseño de servicios. Innovación de producto.", "Design de services. Innovation produit.", "Service Design. Produktinnovation.", "Design de serviços. Inovação de produto.", "Service design. Innovazione di prodotto."],
    "Riga, Latvia (EU)": ["Rīga, Latvija (ES)", "Riga, Letonia (UE)", "Riga, Lettonie (UE)", "Riga, Lettland (EU)", "Riga, Letônia (UE)", "Riga, Lettonia (UE)"],
    "AHEAD Studio, SIA. All rights reserved.": ["AHEAD Studio, SIA. Visas tiesības aizsargātas.", "AHEAD Studio, SIA. Todos los derechos reservados.", "AHEAD Studio, SIA. Tous droits réservés.", "AHEAD Studio, SIA. Alle Rechte vorbehalten.", "AHEAD Studio, SIA. Todos os direitos reservados.", "AHEAD Studio, SIA. Tutti i diritti riservati."],
    "Privacy policy": ["Privātuma politika", "Política de privacidad", "Politique de confidentialité", "Datenschutz", "Política de privacidade", "Informativa sulla privacy"],
    "Cookie settings": ["Sīkdatņu iestatījumi", "Configuración de cookies", "Paramètres des cookies", "Cookie-Einstellungen", "Configurações de cookies", "Impostazioni cookie"],
    "Cookies": ["Sīkdatnes", "Cookies", "Cookies", "Cookies", "Cookies", "Cookie"],
    "We use Google Analytics to understand how this site is used. It only runs if you accept.": ["Mēs izmantojam Google Analytics, lai saprastu, kā tiek lietota šī lapa. Tas darbojas tikai tad, ja piekrīti.", "Usamos Google Analytics para entender cómo se usa este sitio. Solo se activa si aceptas.", "Nous utilisons Google Analytics pour comprendre l’usage de ce site. Il ne s’active que si vous acceptez.", "Wir nutzen Google Analytics, um zu verstehen, wie diese Seite genutzt wird. Es läuft nur, wenn du zustimmst.", "Usamos o Google Analytics para entender como este site é usado. Ele só funciona se você aceitar.", "Usiamo Google Analytics per capire come viene usato questo sito. Si attiva solo se accetti."],
    "Accept": ["Piekrītu", "Aceptar", "Accepter", "Akzeptieren", "Aceitar", "Accetta"],
    "Decline": ["Noraidīt", "Rechazar", "Refuser", "Ablehnen", "Recusar", "Rifiuta"]
  };
  var I = window.IDEA_LANG = { codes: ['en', 'lv', 'es', 'fr', 'de', 'pt', 'it'], current: 'en', onchange: null };
  I.t = function (s) { var i = I.codes.indexOf(I.current); return (i > 0 && TEXT[s] && TEXT[s][i - 1]) || s; };
  var texts = [], attrs = [], box = document.getElementById('lang'), desc = document.querySelector('meta[name="description"]');
  var title = document.title, about = desc.content;
  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
  while ((n = w.nextNode())) if (TEXT[n.nodeValue.trim()] && !n.parentElement.closest('#lang,script,style')) texts.push([n, n.nodeValue]);
  document.querySelectorAll('[aria-label]').forEach(function (el) { attrs.push([el, el.getAttribute('aria-label')]); });
  function set(code, byUser) {
    I.current = code; box.value = code;
    texts.forEach(function (p) { var k = p[1].trim(); p[0].nodeValue = p[1].replace(k, function () { return I.t(k); }); });
    attrs.forEach(function (p) { p[0].setAttribute('aria-label', I.t(p[1])); });
    document.documentElement.lang = code === 'pt' ? 'pt-BR' : code;
    document.title = I.t(title); desc.content = I.t(about);
    if (byUser) {
      try { localStorage.setItem('ahead-idea-lang', code); if (code === 'lv' || code === 'en') localStorage.setItem('ahead-lang', code); } catch (e) {}
      try { history.replaceState(null, '', '?lang=' + code); } catch (e) {}
      if (I.onchange) I.onchange();
    }
  }
  box.addEventListener('change', function () { set(box.value, true); box.blur(); });
  var ok = function (c) { return I.codes.indexOf(c) >= 0 ? c : null; }, q = /[?&]lang=(\w\w)/.exec(location.search), saved = null;
  try { saved = localStorage.getItem('ahead-idea-lang') || localStorage.getItem('ahead-lang'); } catch (e) {}
  set(ok(q && q[1]) || ok(saved) || ok((navigator.language || '').slice(0, 2).toLowerCase()) || 'en');
})();
