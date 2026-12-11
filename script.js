/* ==========================================================================
   UniTo Crowd — Funds TOgether | Motore Client-Side Unificato (script.js)
   Conforme a WCAG 2.2 Livello AA e WAI-ARIA 1.2 Authoring Practices (APG)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initGlobalModals();
  initLanguageToggle();
  initHeaderSearch();
  initCatalogPage();
  initProjectPage();
  initCheckoutPage();
  initProponiPage();
});

/* --------------------------------------------------------------------------
   1. SWITCH LINGUA GLOBALE IT | EN
   Sincronizza testi, placeholder, documenti legali Privacy e attributo lang
   -------------------------------------------------------------------------- */
function initLanguageToggle() {
  const savedLang = sessionStorage.getItem('unito_lang') || 'it';
  applyLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang');
      sessionStorage.setItem('unito_lang', lang);
      applyLanguage(lang);
    });
  });
}

function applyLanguage(lang) {
  document.documentElement.setAttribute('lang', lang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    const isActive = btn.getAttribute('data-lang') === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  // Traduce tutti gli elementi dotati di attributi bilingui data-it e data-en
  document.querySelectorAll('[data-it][data-en]').forEach(el => {
    el.textContent = lang === 'en' ? el.getAttribute('data-en') : el.getAttribute('data-it');
  });

  // Traduce i placeholder dei campi di input e ricerca
  document.querySelectorAll('[data-placeholder-it][data-placeholder-en]').forEach(input => {
    input.placeholder = lang === 'en'
      ? input.getAttribute('data-placeholder-en')
      : input.getAttribute('data-placeholder-it');
  });

  // Traduce i tooltip bilingui
  document.querySelectorAll('[data-tooltip-it][data-tooltip-en]').forEach(tip => {
    tip.setAttribute(
      'data-tooltip',
      lang === 'en' ? tip.getAttribute('data-tooltip-en') : tip.getAttribute('data-tooltip-it')
    );
  });

  // Sincronizza in tempo reale la modale Privacy Policy & Terms of Use
  const privIt = document.getElementById('privacy-content-it');
  const privEn = document.getElementById('privacy-content-en');
  if (privIt && privEn) {
    privIt.style.display = lang === 'en' ? 'none' : 'block';
    privEn.style.display = lang === 'en' ? 'block' : 'none';
  }

  // Notifica le pagine con contenuti dinamici JS (progetto.html, partner.html, proponi.html, catalogo.html)
  document.dispatchEvent(new CustomEvent('unito:langchange', { detail: { lang } }));
}

/* --------------------------------------------------------------------------
   2. RICERCA GLOBALE DALL'HEADER
   -------------------------------------------------------------------------- */
function initHeaderSearch() {
  const form = document.getElementById('header-search-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('header-search-input');
    const query = input ? input.value.trim() : '';

    sessionStorage.setItem('unito_cat_query', query);
    sessionStorage.setItem('unito_cat_filter', 'all');
    sessionStorage.setItem('unito_status_filter', 'all');
    window.location.href = `catalogo.html${query ? `?q=${encodeURIComponent(query)}` : ''}`;
  });
}

/* --------------------------------------------------------------------------
   3. MODALE UNIFICATA DI LOGIN + AREA RISERVATA E MODALE PRIVACY BILINGUE
   Gestione completa del focus da tastiera (WCAG 2.4.3) e Autenticazione Accessibile (WCAG 2.2 - 3.3.8)
   -------------------------------------------------------------------------- */
function initGlobalModals() {
  let lastModalTrigger = null;

  const modalHTML = `
    <!-- MODALE UNIFICATA ACCEDI (Progettista / Partner CSR / Sostenitore) -->
    <div id="login-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="login-modal-title">
      <div class="modal-content">
        <button type="button" class="modal-close" data-close-modal="login-modal">
          <span aria-hidden="true">✕</span>
          <span class="sr-only" data-it="Chiudi finestra di accesso" data-en="Close sign-in dialog">Chiudi finestra di accesso</span>
        </button>

        <!-- VISTA 1: FORM DI ACCESSO UNIFICATO -->
        <div id="login-view-form">
          <span class="badge badge-active"
                data-it="✓ Autenticazione Istituzionale Unificata UniTo"
                data-en="✓ Unified Institutional Authentication UniTo">
            ✓ Autenticazione Istituzionale Unificata UniTo
          </span>
          <h2 id="login-modal-title"
              data-it="Accedi a UniTo Crowd — Funds TOgether"
              data-en="Sign in to UniTo Crowd — Funds TOgether">
            Accedi a UniTo Crowd — Funds TOgether
          </h2>
          <p class="modal-subtext"
             data-it="Punto di accesso unico al portale per Ricercatori Proponenti, Enti Partner CSR e Sostenitori dell'Università degli Studi di Torino."
             data-en="Single sign-in portal for Proposing Researchers, CSR Partners, and Backers of the University of Turin.">
             Punto di accesso unico al portale per Ricercatori Proponenti, Enti Partner CSR e Sostenitori dell'Università degli Studi di Torino.
          </p>

          <div class="filter-pills" id="login-role-pills" role="group" aria-label="Profilo di accesso">
            <button type="button" class="pill-btn active" aria-pressed="true"
                    data-role-key="researcher"
                    data-role="Ricercatrice / Progettista UniTo"
                    data-demo-email="chiara.ferrero@unito.it">
              <span aria-hidden="true">🎓</span>
              <span data-it="Progettista UniTo" data-en="UniTo Researcher">Progettista UniTo</span>
            </button>
            <button type="button" class="pill-btn" aria-pressed="false"
                    data-role-key="partner"
                    data-role="Partner CSR / Sustainability Manager"
                    data-demo-email="m.dubois@alpinebiotech.eu">
              <span aria-hidden="true">🏢</span>
              <span data-it="Ente Partner CSR" data-en="CSR Partner">Ente Partner CSR</span>
            </button>
            <button type="button" class="pill-btn" aria-pressed="false"
                    data-role-key="backer"
                    data-role="Sostenitore / Comunità"
                    data-demo-email="elena.rostagno@istruzione.it">
              <span aria-hidden="true">❤️</span>
              <span data-it="Sostenitore" data-en="Backer">Sostenitore</span>
            </button>
          </div>

          <form id="unified-login-form" style="margin-top:1rem;">
            <div class="form-group">
              <label for="login-email" data-it="Email Istituzionale (@unito.it) o Personale (*)"
                     data-en="Institutional (@unito.it) or Personal Email (*)">
                Email Istituzionale (@unito.it) o Personale (*)
              </label>
              <input type="email" id="login-email" name="username" autocomplete="username" class="form-input input-valid" value="chiara.ferrero@unito.it" required>
            </div>
            <div class="form-group">
              <div class="pass-label-row">
                <label for="login-pass" style="margin-bottom:0;">Password (*)</label>
                <button type="button" id="toggle-pass-visibility" class="pass-toggle-btn"
                        aria-pressed="false" data-it="Mostra password" data-en="Show password">
                  Mostra password
                </button>
              </div>
              <input type="password" id="login-pass" name="password" autocomplete="current-password" class="form-input input-valid" value="UnitoCrowd2026!" required>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">
              <span data-it="Accedi come " data-en="Sign in as ">Accedi come </span>
              <span id="selected-role-label">Ricercatrice / Progettista UniTo</span>
            </button>
          </form>
        </div>

        <!-- VISTA 2: DASHBOARD AREA RISERVATA CON BARRA DI NAVIGAZIONE PERSISTENTE -->
        <div id="login-view-dashboard" style="display:none;">
          <div class="dash-topbar">
            <strong id="dash-header-badge">🏛️ Area Progettisti UniTo</strong>
            <nav aria-label="Navigazione rapida Area Riservata" style="display:flex; gap:14px; font-size:0.85rem; align-items:center;">
              <a href="index.html#main-content" class="dash-home-link">🏠 Torna alla Home</a>
              <a href="catalogo.html">Esplora Progetti</a>
              <a href="proponi.html#faq-section">FAQ &amp; Guida</a>
              <a href="partner.html">Partner</a>
            </nav>
          </div>

          <span class="badge badge-active"
                data-it="✓ Sessione Istituzionale Attiva"
                data-en="✓ Active Institutional Session">
            ✓ Sessione Istituzionale Attiva
          </span>
          <h3 id="dash-welcome-title">
            Benvenuta, Dott.ssa Chiara Ferrero (DISAFA UniTo)
          </h3>
          <p id="dash-welcome-sub" class="modal-subtext"
             data-it="Da questa bacheca puoi monitorare lo stato delle tue proposte, consultare la documentazione fiscale e navigare verso tutte le sezioni del portale."
             data-en="From this dashboard you can monitor your proposals, download tax documentation, and navigate across all portal sections.">
            Da questa bacheca puoi monitorare lo stato delle tue proposte, consultare la documentazione fiscale e navigare verso tutte le sezioni del portale.
          </p>

          <div id="dash-card-content" class="dash-card-box">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
              <span class="badge badge-active">In Pre-Campagna • Step 3/4</span>
              <span><strong>Protocollo #CAND-UNITO-2026-19</strong></span>
            </div>
            <p><strong>PolliNet: Monitoraggio Bioacustico degli Impollinatori Alpini</strong></p>
            <p style="font-size:0.86rem;">
              <strong>Budget:</strong> 8.000 € (4.000 € Community + 4.000 € Match-Funding UniTo) • <strong>Campaign Manager:</strong> Dott.ssa Flavia Dian
            </p>
          </div>

          <div style="display:flex; gap:10px; justify-content:space-between; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" id="back-to-login-btn">← Cambia Profilo / Esci</button>
            <div style="display:flex; gap:8px;">
              <a href="index.html#main-content" class="btn btn-secondary">🏠 Vai alla Home</a>
              <a href="proponi.html#candidatura-section" id="dash-primary-action" class="btn btn-primary">Gestisci Proposta →</a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MODALE INFORMATIVA PRIVACY & CONDIZIONI D'USO BILINGUE (IT / EN) -->
    <div id="privacy-modal" class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="privacy-modal-heading">
      <div class="modal-content">
        <button type="button" class="modal-close" data-close-modal="privacy-modal">
          <span aria-hidden="true">✕</span>
          <span class="sr-only" data-it="Chiudi informativa privacy" data-en="Close privacy policy">Chiudi informativa privacy</span>
        </button>

        <!-- Versione Italiana -->
        <div id="privacy-content-it">
          <span class="badge badge-active">✓ Documento Ufficiale in Lingua Italiana (UE GDPR)</span>
          <h2 id="privacy-modal-heading">
            Informativa Privacy e Condizioni d'Uso (UE GDPR 2016/679)
          </h2>
          <ol class="modal-legal-list">
            <li>
              <strong>Titolare del Trattamento:</strong> Università degli Studi di Torino (Via Verdi 8, 10124 Torino) in co-titolarità con il gestore tecnologico Ginger Crowdfunding S.r.l. Società Benefit, ai sensi dell'art. 13 del Regolamento UE 2016/679 (GDPR).
            </li>
            <li>
              <strong>Tutela del Donatore e Regola "O tutto o niente":</strong> I dati inseriti nel Checkout sono trattati esclusivamente per elaborare la transazione liberale, emettere la ricevuta fiscale detraibile e disporre il rimborso automatico integrale (100%) qualora la campagna non raggiunga l'obiettivo entro la scadenza.
            </li>
            <li>
              <strong>Diritti degli Interessati e Accessibilità:</strong> Gli utenti possono esercitare in qualsiasi momento i diritti previsti dagli artt. 15–22 del GDPR scrivendo a <em>crowdfunding@unito.it</em>.
            </li>
          </ol>
        </div>

        <!-- Versione Inglese Ufficiale -->
        <div id="privacy-content-en" style="display:none;" lang="en">
          <span class="badge badge-active">✓ Official English Legal Document (EU GDPR)</span>
          <h2>
            Privacy Policy &amp; Terms of Use (EU GDPR Regulation 2016/679)
          </h2>
          <ol class="modal-legal-list">
            <li>
              <strong>Data Controller:</strong> University of Turin (Università degli Studi di Torino, Via Verdi 8, 10124 Turin, Italy), acting in joint controllership with Ginger Crowdfunding S.r.l. Benefit Corporation under Art. 13 of EU Regulation 2016/679 (GDPR).
            </li>
            <li>
              <strong>Backer Protection &amp; "All-or-Nothing" Rule:</strong> Personal data provided during Checkout is processed strictly to execute your pledge, issue official tax-deductible receipts for citizens and CSR corporate partners, and guarantee a 100% automatic refund if the campaign does not reach its goal.
            </li>
            <li>
              <strong>Data Subject Rights:</strong> International backers and corporate partners may exercise their rights under Articles 15–22 of the EU GDPR at any time by contacting <em>crowdfunding@unito.it</em>.
            </li>
          </ol>
        </div>

        <div style="margin-top:18px; display:flex; justify-content:flex-end; gap:10px;">
          <button type="button" class="btn btn-secondary" data-close-modal="privacy-modal"
                  data-it="✓ Ho letto e compreso (Chiudi)" data-en="✓ I have read and understood (Close)">
            ✓ Ho letto e compreso (Chiudi)
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHTML);

  function openModal(modalId, triggerEl) {
    lastModalTrigger = triggerEl || document.activeElement;
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('open');
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
      lastModalTrigger.focus();
    }
  }

  // Apertura Modale Unificata Login
  document.querySelectorAll('[data-open-login]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('login-modal', btn);
    });
  });

  // Apertura Modale Privacy sincronizzata con la lingua attiva IT | EN
  document.querySelectorAll('[data-open-privacy]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const currentLang = sessionStorage.getItem('unito_lang') || 'it';
      document.getElementById('privacy-content-it').style.display = currentLang === 'en' ? 'none' : 'block';
      document.getElementById('privacy-content-en').style.display = currentLang === 'en' ? 'block' : 'none';
      openModal('privacy-modal', btn);
    });
  });

  // Chiusura tramite bottone ✕ o bottone Chiudi
  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-close-modal');
      closeModal(document.getElementById(target));
    });
  });

  // Chiusura Universale tramite tasto ESC + Focus Trap dentro la modale aperta (WCAG 2.1.2 / 2.4.3)
  document.addEventListener('keydown', (e) => {
    const openModalEl = document.querySelector('.modal-backdrop.open');
    if (!openModalEl) return;

    if (e.key === 'Escape') {
      closeModal(openModalEl);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = Array.from(
        openModalEl.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])')
      ).filter(el => el.offsetParent !== null);

      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  document.addEventListener('click', (e) => {
    if (e.target && e.target.classList && e.target.classList.contains('modal-backdrop')) {
      closeModal(e.target);
    }
  });

  // Toggle Mostra/Nascondi Password per Autenticazione Accessibile (WCAG 2.2 - 3.3.8)
  const togglePassBtn = document.getElementById('toggle-pass-visibility');
  const passInput = document.getElementById('login-pass');
  if (togglePassBtn && passInput) {
    togglePassBtn.addEventListener('click', () => {
      const isHidden = passInput.type === 'password';
      passInput.type = isHidden ? 'text' : 'password';
      togglePassBtn.setAttribute('aria-pressed', isHidden ? 'true' : 'false');
      const lang = sessionStorage.getItem('unito_lang') || 'it';
      togglePassBtn.textContent = isHidden
        ? (lang === 'en' ? 'Hide password' : 'Nascondi password')
        : (lang === 'en' ? 'Show password' : 'Mostra password');
    });
  }

  // Selezione Ruolo nella Modale Login con aria-pressed aggiornato
  let currentRoleKey = 'researcher';
  document.querySelectorAll('#login-role-pills .pill-btn').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('#login-role-pills .pill-btn').forEach(p => {
        p.classList.remove('active');
        p.setAttribute('aria-pressed', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-pressed', 'true');
      currentRoleKey = pill.getAttribute('data-role-key') || 'researcher';
      document.getElementById('selected-role-label').textContent = pill.getAttribute('data-role');
      const demoEmail = pill.getAttribute('data-demo-email');
      if (demoEmail) document.getElementById('login-email').value = demoEmail;
    });
  });

  // Submit Login -> Mostra la Dashboard
  const loginForm = document.getElementById('unified-login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dashBadge = document.getElementById('dash-header-badge');
      const dashTitle = document.getElementById('dash-welcome-title');
      const dashCard = document.getElementById('dash-card-content');
      const dashAction = document.getElementById('dash-primary-action');

      if (currentRoleKey === 'partner') {
        dashBadge.textContent = '🏢 Area Partner & CSR UniTo';
        dashTitle.textContent = 'Welcome, Alpine BioTech CSR Office';
        dashCard.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span class="badge badge-active">Partner CSR Accreditato • Bilancio ESG 2026</span>
            <span><strong>Contributo: 15.000 €</strong></span>
          </div>
          <p><strong>Progetti Co-Finanziati: BRIGHT (221%) &amp; MILK-ACT (88%)</strong></p>
          <p style="font-size:0.86rem;">Rendicontazione fNIRS disponibile nella Timeline • Ricevute fiscali IT/EN pronte per il Board.</p>
        `;
        dashAction.href = 'partner.html';
        dashAction.textContent = 'Vai alla Vetrina Partner →';
      } else if (currentRoleKey === 'backer') {
        dashBadge.textContent = '❤️ Area Sostenitori UniTo';
        dashTitle.textContent = 'Benvenuta, Elena Rostagno (Donatrice Verificata)';
        dashCard.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span class="badge badge-active">Donazione Registrata #UNITO-2026-8492</span>
            <span><strong>50,00 € (Impatto 2x: 100,00 €)</strong></span>
          </div>
          <p><strong>Progetto Sostenuto: MILK-ACT (VIRMOLAB Medicina)</strong></p>
          <p style="font-size:0.86rem;">Ricompensa: Microguida MILK-ACT + Hall of Fame • Ricevuta detraibile disponibile.</p>
        `;
        dashAction.href = 'progetto.html?proj=milk-act';
        dashAction.textContent = 'Vai al Progetto Sostenuto →';
      } else {
        dashBadge.textContent = '🏛️ Area Progettisti UniTo';
        dashTitle.textContent = 'Benvenuta, Dott.ssa Chiara Ferrero (DISAFA UniTo)';
        dashCard.innerHTML = `
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span class="badge badge-active">In Pre-Campagna • Step 3/4</span>
            <span><strong>Protocollo #CAND-UNITO-2026-19</strong></span>
          </div>
          <p><strong>PolliNet: Monitoraggio Bioacustico degli Impollinatori Alpini</strong></p>
          <p style="font-size:0.86rem;"><strong>Budget:</strong> 8.000 € (4.000 € Community + 4.000 € Match-Funding UniTo) • <strong>Campaign Manager:</strong> Dott.ssa Flavia Dian</p>
        `;
        dashAction.href = 'proponi.html#candidatura-section';
        dashAction.textContent = 'Gestisci Proposta →';
      }

      document.getElementById('login-view-form').style.display = 'none';
      document.getElementById('login-view-dashboard').style.display = 'block';
    });
  }

  const backBtn = document.getElementById('back-to-login-btn');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      document.getElementById('login-view-dashboard').style.display = 'none';
      document.getElementById('login-view-form').style.display = 'block';
    });
  }
}

/* --------------------------------------------------------------------------
   4. LOGICA PAGINA CATALOGO: FILTRI, RICERCA, EMPTY STATE E PERSISTENZA
   -------------------------------------------------------------------------- */
function initCatalogPage() {
  const catalogGrid = document.getElementById('catalog-projects-grid');
  if (!catalogGrid) return;

  const cards = Array.from(catalogGrid.querySelectorAll('.project-card'));
  const catButtons = document.querySelectorAll('[data-filter-cat]');
  const statusButtons = document.querySelectorAll('[data-filter-status]');
  const sortSelect = document.getElementById('catalog-sort');
  const searchInput = document.getElementById('catalog-search');
  const emptyState = document.getElementById('catalog-empty-state');
  const emptyQuerySpan = document.getElementById('empty-query-text');
  const countSpan = document.getElementById('catalog-results-count');
  const resetBtn = document.getElementById('reset-filters-btn');
  const emptyResetBtn = document.getElementById('empty-reset-btn');

  const params = new URLSearchParams(window.location.search);
  let state = {
    cat: params.get('cat') || sessionStorage.getItem('unito_cat_filter') || 'all',
    status: params.get('status') || sessionStorage.getItem('unito_status_filter') || 'all',
    sort: params.get('sort') || sessionStorage.getItem('unito_sort') || 'goal',
    query: params.get('q') !== null ? params.get('q') : (sessionStorage.getItem('unito_cat_query') || '')
  };
  let lastAutoClearedQuery = '';

  function updateCatalogUI() {
    sessionStorage.setItem('unito_cat_filter', state.cat);
    sessionStorage.setItem('unito_status_filter', state.status);
    sessionStorage.setItem('unito_sort', state.sort);
    sessionStorage.setItem('unito_cat_query', state.query);

    const urlParams = new URLSearchParams();
    if (state.cat !== 'all') urlParams.set('cat', state.cat);
    if (state.status !== 'all') urlParams.set('status', state.status);
    if (state.sort !== 'goal') urlParams.set('sort', state.sort);
    if (state.query) urlParams.set('q', state.query);
    const newUrl = urlParams.toString()
      ? `${window.location.pathname}?${urlParams.toString()}`
      : window.location.pathname;
    window.history.replaceState(state, '', newUrl);

    catButtons.forEach(b => {
      const isAct = b.getAttribute('data-filter-cat') === state.cat;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    statusButtons.forEach(b => {
      const isAct = b.getAttribute('data-filter-status') === state.status;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });
    if (sortSelect) sortSelect.value = state.sort;
    if (searchInput && searchInput.value !== state.query) searchInput.value = state.query;

    const visibleCards = cards.filter(card => {
      const cCat = card.getAttribute('data-cat');
      const cStatus = card.getAttribute('data-status');
      const cText = card.textContent.toLowerCase();
      const matchCat = state.cat === 'all' || cCat === state.cat;
      const matchStatus = state.status === 'all' || cStatus === state.status;
      const matchQuery = !state.query || cText.includes(state.query.toLowerCase());
      return matchCat && matchStatus && matchQuery;
    });

    visibleCards.sort((a, b) => {
      if (state.sort === 'raised') {
        return Number(b.getAttribute('data-raised')) - Number(a.getAttribute('data-raised'));
      }
      if (state.sort === 'recent') {
        return Number(b.getAttribute('data-order')) - Number(a.getAttribute('data-order'));
      }
      return Number(b.getAttribute('data-pct')) - Number(a.getAttribute('data-pct'));
    });

    cards.forEach(c => (c.style.display = 'none'));
    visibleCards.forEach(c => {
      c.style.display = 'flex';
      catalogGrid.appendChild(c);
    });

    if (countSpan) countSpan.textContent = visibleCards.length;

    if (visibleCards.length === 0) {
      catalogGrid.style.display = 'none';
      emptyState.style.display = 'block';
      if (emptyQuerySpan) {
        const lang = sessionStorage.getItem('unito_lang') || 'it';
        emptyQuerySpan.textContent = state.query || (lang === 'en' ? 'selected filters' : 'i filtri selezionati');
      }
    } else {
      catalogGrid.style.display = 'grid';
      emptyState.style.display = 'none';
    }
  }

  const clearSearchBtn = document.getElementById('clear-search-btn');
  const autoNoticeEl = document.getElementById('catalog-auto-notice');

  function syncClearSearchBtn() {
    if (clearSearchBtn) {
      clearSearchBtn.style.display = state.query ? 'inline-flex' : 'none';
    }
  }

  function showAutoClearNotice(oldQuery) {
    if (!autoNoticeEl) return;
    lastAutoClearedQuery = oldQuery;
    const lang = sessionStorage.getItem('unito_lang') || 'it';
    autoNoticeEl.textContent = lang === 'en'
      ? `ℹ️ Search "${oldQuery}" was automatically cleared so you can view projects in the selected filter.`
      : `ℹ️ La ricerca "${oldQuery}" è stata azzerata automaticamente per mostrare i progetti del filtro selezionato.`;
    autoNoticeEl.style.display = 'block';
  }

  function hideAutoClearNotice() {
    lastAutoClearedQuery = '';
    if (autoNoticeEl) {
      autoNoticeEl.style.display = 'none';
      autoNoticeEl.textContent = '';
    }
  }

  document.addEventListener('unito:langchange', () => {
    if (lastAutoClearedQuery) {
      showAutoClearNotice(lastAutoClearedQuery);
    }
    updateCatalogUI();
  });

  function wouldHaveZeroResults(nextCat, nextStatus, nextQuery) {
    return cards.filter(card => {
      const cCat = card.getAttribute('data-cat');
      const cStatus = card.getAttribute('data-status');
      const cText = card.textContent.toLowerCase();
      const matchCat = nextCat === 'all' || cCat === nextCat;
      const matchStatus = nextStatus === 'all' || cStatus === nextStatus;
      const matchQuery = !nextQuery || cText.includes(nextQuery.toLowerCase());
      return matchCat && matchStatus && matchQuery;
    }).length === 0;
  }

  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextCat = btn.getAttribute('data-filter-cat');
      state.cat = nextCat;
      if (state.query && wouldHaveZeroResults(state.cat, state.status, state.query)) {
        const cleared = state.query;
        state.query = '';
        if (searchInput) searchInput.value = '';
        showAutoClearNotice(cleared);
      } else {
        hideAutoClearNotice();
      }
      updateCatalogUI();
      syncClearSearchBtn();
    });
  });

  statusButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextStatus = btn.getAttribute('data-filter-status');
      state.status = nextStatus;
      if (state.query && wouldHaveZeroResults(state.cat, state.status, state.query)) {
        const cleared = state.query;
        state.query = '';
        if (searchInput) searchInput.value = '';
        showAutoClearNotice(cleared);
      } else {
        hideAutoClearNotice();
      }
      updateCatalogUI();
      syncClearSearchBtn();
    });
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      updateCatalogUI();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      state.query = searchInput.value.trim();
      hideAutoClearNotice();
      updateCatalogUI();
      syncClearSearchBtn();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      state.query = '';
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      hideAutoClearNotice();
      updateCatalogUI();
      syncClearSearchBtn();
    });
  }

  function resetAllFilters() {
    state = { cat: 'all', status: 'all', sort: 'goal', query: '' };
    if (searchInput) searchInput.value = '';
    hideAutoClearNotice();
    updateCatalogUI();
    syncClearSearchBtn();
  }

  if (resetBtn) resetBtn.addEventListener('click', resetAllFilters);
  if (emptyResetBtn) emptyResetBtn.addEventListener('click', resetAllFilters);

  updateCatalogUI();
  syncClearSearchBtn();
}

/* --------------------------------------------------------------------------
   5. LOGICA SCHEDA PROGETTO (Switch Attivo/Concluso, Tab WAI-ARIA, Ricompense)
   -------------------------------------------------------------------------- */
function initProjectPage() {
  const projectPage = document.getElementById('project-detail-page');
  if (!projectPage) return;

  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      tabPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const panel = document.getElementById(target);
      if (panel) panel.classList.add('active');
    });
  });

  // Se l'URL contiene un'ancora tab (es. #tab-budget o #tab-aggiornamenti), attiva subito il tab corrispondente
  if (window.location.hash) {
    const hashTarget = window.location.hash.replace('#', '');
    const matchingTabBtn = document.querySelector(`.tab-btn[data-tab="${hashTarget}"]`);
    if (matchingTabBtn) matchingTabBtn.click();
  }

  const switcherBtns = document.querySelectorAll('[data-switch-project]');
  const params = new URLSearchParams(window.location.search);
  const initialProj = params.get('proj') || sessionStorage.getItem('unito_current_proj') || 'milk-act';

  function renderProjectState(projKey) {
    sessionStorage.setItem('unito_current_proj', projKey);
    window.history.replaceState({ proj: projKey }, '', `${window.location.pathname}?proj=${projKey}`);

    switcherBtns.forEach(b => {
      const isAct = b.getAttribute('data-switch-project') === projKey;
      b.classList.toggle('active', isAct);
      b.setAttribute('aria-pressed', isAct ? 'true' : 'false');
    });

    const isClosed = projKey === 'bright';
    const titleEl = document.getElementById('proj-title');
    const deptEl = document.getElementById('proj-dept');
    const breadcrumbEl = document.getElementById('proj-breadcrumb-name');
    const statusBadge = document.getElementById('proj-status-badge');
    const raisedEl = document.getElementById('proj-raised');
    const goalEl = document.getElementById('proj-goal');
    const donorsEl = document.getElementById('proj-donors');
    const daysEl = document.getElementById('proj-days');
    const barFill = document.getElementById('proj-bar-fill');
    const closedAlert = document.getElementById('closed-project-alert');
    const customInput = document.getElementById('custom-donation-input');
    const customBtn = document.getElementById('custom-donation-btn');
    const rewardCards = document.querySelectorAll('.reward-option');

    const lang = sessionStorage.getItem('unito_lang') || 'it';
    const isEn = lang === 'en';

    if (projKey === 'speechmate') {
      titleEl.textContent = isEn
        ? 'SpeechMatE: Accessible Voice-Driven Mathematics for Students with Motor Disabilities'
        : 'SpeechMatE: Matematica Vocale Accessibile per Studenti con Disabilità Motorie';
      deptEl.textContent = isEn
        ? 'Principal Investigator: Prof. Sofia Polin — Dept. of Mathematics "Giuseppe Peano" UniTo'
        : 'Responsabile Scientifico: Prof.ssa Sofia Polin — Dipartimento di Matematica "Giuseppe Peano" UniTo';
      breadcrumbEl.textContent = 'SpeechMatE';
      raisedEl.textContent = '8.450 €';
      goalEl.textContent = isEn
        ? 'raised of €10,000 (€5,000 Community + €5,000 UniTo Match-Funding)'
        : 'raccolti su 10.000 € (5.000 € Community + 5.000 € Raddoppio UniTo)';
      donorsEl.textContent = isEn ? '👥 142 backers' : '👥 142 sostenitori';
      daysEl.textContent = isEn ? '⏳ 19 days left' : '⏳ 19 giorni al termine';
    } else if (projKey === 'bright') {
      titleEl.textContent = 'BRIGHT: Brain Research in Interactive Gaming & Human Technology';
      deptEl.textContent = isEn
        ? 'Cognitive Neuroscience Group — Department of Psychology UniTo'
        : 'Gruppo Neuroscienze Cognitive — Dipartimento di Psicologia UniTo';
      breadcrumbEl.textContent = isEn ? 'BRIGHT (Completed Campaign)' : 'BRIGHT (Campagna Conclusa)';
      raisedEl.textContent = '22.182 €';
      goalEl.textContent = isEn
        ? 'raised of €10,000 (221% Goal Reached + UniTo Match-Funding)'
        : 'raccolti su 10.000 € (Obiettivo Raggiunto al 221% + Cofinanziamento UniTo)';
      donorsEl.textContent = isEn ? '👥 111 backers' : '👥 111 sostenitori';
      daysEl.textContent = isEn ? '🔒 Campaign Completed' : '🔒 Campagna Conclusa';
    } else {
      titleEl.textContent = isEn
        ? "MILK-ACT: Protecting Premature Newborns from Tomorrow's Viruses Through Human Milk"
        : 'MILK-ACT: Proteggere i più piccoli dai virus di domani attraverso il latte materno';
      deptEl.textContent = isEn
        ? 'Principal Investigator: Prof. Valeria Rossi — VIRMOLAB Dept. of Clinical & Biological Sciences UniTo'
        : 'Responsabile Scientifico: Prof.ssa Valeria Rossi — VIRMOLAB Dip. Scienze Cliniche e Biologiche UniTo';
      breadcrumbEl.textContent = 'MILK-ACT';
      raisedEl.textContent = '14.200 €';
      goalEl.textContent = isEn
        ? 'raised of €16,000 (€8,000 Community + €8,000 UniTo Match-Funding)'
        : 'raccolti su 16.000 € (8.000 € Community + 8.000 € Raddoppio UniTo)';
      donorsEl.textContent = isEn ? '👥 198 backers' : '👥 198 sostenitori';
      daysEl.textContent = isEn ? '⏳ Ends 17/11/2026' : '⏳ Scade il 17/11/2026';
    }

    if (isClosed) {
      statusBadge.className = 'badge badge-closed';
      statusBadge.textContent = isEn ? '🔒 Campaign Completed — Funding Closed' : '🔒 Campagna Conclusa — Raccolta Chiusa';
      barFill.classList.add('closed');
      if (closedAlert) closedAlert.style.display = 'block';
      customInput.disabled = true;
      customInput.setAttribute('disabled', 'disabled');
      customInput.value = '';
      customInput.placeholder = isEn ? 'Fundraising ended' : 'Raccolta fondi terminata';
      customBtn.disabled = true;
      customBtn.setAttribute('disabled', 'disabled');
      customBtn.textContent = isEn ? '🔒 Campaign Completed' : '🔒 Campagna Conclusa';
      rewardCards.forEach(card => {
        card.classList.add('disabled');
        card.classList.remove('selected');
        const btn = card.querySelector('button');
        if (btn) {
          btn.disabled = true;
          btn.setAttribute('disabled', 'disabled');
          btn.textContent = isEn ? '🔒 Not selectable (Campaign Completed)' : '🔒 Non selezionabile (Progetto Concluso)';
        }
      });
    } else {
      statusBadge.className = 'badge badge-active';
      statusBadge.textContent = isEn ? '● Active Campaign — Open for Support' : '● Campagna Attiva — Sostenibile Ora';
      barFill.classList.remove('closed');
      if (closedAlert) closedAlert.style.display = 'none';
      customInput.disabled = false;
      customInput.removeAttribute('disabled');
      if (!customInput.value) customInput.value = '25';
      customInput.placeholder = isEn ? 'Amount € (min. €5)' : 'Importo € (min. 5€)';
      customBtn.disabled = false;
      customBtn.removeAttribute('disabled');
      customBtn.textContent = isEn ? 'Donate Now →' : 'Dona Ora →';
      rewardCards.forEach(card => {
        card.classList.remove('disabled');
        const btn = card.querySelector('button');
        if (btn) {
          btn.disabled = false;
          btn.removeAttribute('disabled');
          const amt = card.getAttribute('data-amount');
          btn.textContent = isEn ? `Select this reward (€${amt}) →` : `Scegli questa ricompensa (${amt} €) →`;
        }
      });
    }
  }

  document.addEventListener('unito:langchange', () => {
    const cur = sessionStorage.getItem('unito_current_proj') || initialProj;
    renderProjectState(cur);
  });

  switcherBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      renderProjectState(btn.getAttribute('data-switch-project'));
    });
  });

  const customForm = document.getElementById('custom-donation-form');
  if (customForm) {
    customForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const customInput = document.getElementById('custom-donation-input');
      if (!customInput || customInput.disabled) return false;
      const val = Math.max(5, Number(customInput.value) || 25);
      const curProj = sessionStorage.getItem('unito_current_proj') || initialProj;
      const lang = sessionStorage.getItem('unito_lang') || 'it';
      sessionStorage.setItem('unito_checkout_amount', val);
      sessionStorage.setItem(
        'unito_checkout_reward',
        lang === 'en'
          ? 'Custom Pledge — Official UniTo Donation Certificate'
          : 'Contributo Libero ("Fai tu") — Attestato Ufficiale UniTo'
      );
      window.location.href = `checkout.html?proj=${encodeURIComponent(curProj)}&amount=${val}`;
    });
  }

  document.querySelectorAll('.reward-option').forEach(card => {
    card.addEventListener('click', () => {
      if (card.classList.contains('disabled')) return;
      const amt = card.getAttribute('data-amount');
      const title = card.getAttribute('data-reward-title');
      const curProj = sessionStorage.getItem('unito_current_proj') || initialProj;
      sessionStorage.setItem('unito_checkout_amount', amt);
      sessionStorage.setItem('unito_checkout_reward', title);
      window.location.href = `checkout.html?proj=${encodeURIComponent(curProj)}&amount=${amt}`;
    });
  });

  renderProjectState(initialProj);
}

/* --------------------------------------------------------------------------
   6. LOGICA CHECKOUT: VALIDAZIONE ACCESSIBILE CON ARIA-INVALID E TOTALE LIVE
   -------------------------------------------------------------------------- */
function initCheckoutPage() {
  const checkoutForm = document.getElementById('checkout-form');
  if (!checkoutForm) return;

  const amountInput = document.getElementById('chk-amount');
  const nameInput = document.getElementById('chk-name');
  const emailInput = document.getElementById('chk-email');
  const privacyCheck = document.getElementById('chk-privacy');
  const anonCheck = document.getElementById('chk-anon');
  const submitBtn = document.getElementById('chk-submit-btn');

  const summaryAmount = document.getElementById('summary-amount-val');
  const summaryTotal = document.getElementById('summary-total-val');
  const summaryReward = document.getElementById('summary-reward-title');

  const params = new URLSearchParams(window.location.search);
  if (params.get('proj')) {
    sessionStorage.setItem('unito_current_proj', params.get('proj'));
  }
  const savedAmt = params.get('amount') || sessionStorage.getItem('unito_checkout_amount') || '50';
  const savedReward = sessionStorage.getItem('unito_checkout_reward') || 'Microguida Scientifica MILK-ACT + Hall of Fame Digitale (50 €)';

  amountInput.value = savedAmt;
  if (summaryReward) summaryReward.textContent = savedReward;

  function updateSummaryTotal() {
    const val = Number(amountInput.value);
    const formatted = val >= 5 ? `${val.toFixed(2).replace('.', ',')} €` : '0,00 €';
    if (summaryAmount) summaryAmount.textContent = formatted;
    if (summaryTotal) summaryTotal.textContent = formatted;
  }

  function validateAmount() {
    const val = Number(amountInput.value);
    const fb = document.getElementById('fb-amount');
    const lang = sessionStorage.getItem('unito_lang') || 'it';
    if (!val || val < 5) {
      amountInput.classList.add('input-error');
      amountInput.classList.remove('input-valid');
      amountInput.setAttribute('aria-invalid', 'true');
      fb.className = 'field-feedback error';
      fb.textContent = lang === 'en'
        ? '⚠️ Minimum donation amount is 5.00 €.'
        : '⚠️ Inserisci un importo minimo di almeno 5,00 €.';
      return false;
    }
    amountInput.classList.remove('input-error');
    amountInput.classList.add('input-valid');
    amountInput.setAttribute('aria-invalid', 'false');
    fb.className = 'field-feedback valid';
    fb.textContent = lang === 'en'
      ? '✓ Valid amount (€0.00 platform fees).'
      : '✓ Importo valido (0,00 € commissioni).';
    return true;
  }

  function validateName() {
    const val = nameInput.value.trim();
    const fb = document.getElementById('fb-name');
    const lang = sessionStorage.getItem('unito_lang') || 'it';
    if (val.length < 3 || !val.includes(' ')) {
      nameInput.classList.add('input-error');
      nameInput.classList.remove('input-valid');
      nameInput.setAttribute('aria-invalid', 'true');
      fb.className = 'field-feedback error';
      fb.textContent = lang === 'en'
        ? '⚠️ Please enter both First and Last Name (e.g. Mario Rossi).'
        : '⚠️ Inserisci sia il Nome che il Cognome (es. Mario Rossi).';
      return false;
    }
    nameInput.classList.remove('input-error');
    nameInput.classList.add('input-valid');
    nameInput.setAttribute('aria-invalid', 'false');
    fb.className = 'field-feedback valid';
    fb.textContent = lang === 'en'
      ? '✓ Full name verified for tax receipt.'
      : '✓ Nome e cognome inseriti correttamente.';
    return true;
  }

  function validateEmail() {
    const val = emailInput.value.trim();
    const fb = document.getElementById('fb-email');
    const lang = sessionStorage.getItem('unito_lang') || 'it';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!val.includes('@')) {
      emailInput.classList.add('input-error');
      emailInput.classList.remove('input-valid');
      emailInput.setAttribute('aria-invalid', 'true');
      fb.className = 'field-feedback error';
      fb.textContent = lang === 'en'
        ? '⚠️ Invalid format: missing "@" symbol (e.g. name@domain.it).'
        : '⚠️ Formato errato: manca il simbolo "@" (es. nome.cognome@dominio.it).';
      return false;
    }
    if (!emailRegex.test(val)) {
      emailInput.classList.add('input-error');
      emailInput.classList.remove('input-valid');
      emailInput.setAttribute('aria-invalid', 'true');
      fb.className = 'field-feedback error';
      fb.textContent = lang === 'en'
        ? '⚠️ Incomplete domain after "@" (e.g. .it, .com, @unito.it).'
        : '⚠️ Completa il dominio dell\'email dopo la "@" (es. .it, .com, @unito.it).';
      return false;
    }
    emailInput.classList.remove('input-error');
    emailInput.classList.add('input-valid');
    emailInput.setAttribute('aria-invalid', 'false');
    fb.className = 'field-feedback valid';
    fb.textContent = lang === 'en'
      ? '✓ Valid email address for instant receipt delivery.'
      : '✓ Formato email valido per l\'invio della ricevuta.';
    return true;
  }

  const submitHint = document.getElementById('chk-submit-hint');
  const anonGroup = anonCheck ? anonCheck.closest('.anon-box-group') : null;

  function syncAnonVisual() {
    if (anonGroup && anonCheck) {
      anonGroup.classList.toggle('is-checked', anonCheck.checked);
    }
  }

  function checkOverallValidity() {
    updateSummaryTotal();
    const lang = sessionStorage.getItem('unito_lang') || 'it';
    const isEn = lang === 'en';
    const isAmtOk = Number(amountInput.value) >= 5;
    const isNameOk = nameInput.value.trim().length >= 3 && nameInput.value.trim().includes(' ');
    const isEmailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim());
    const isPrivOk = privacyCheck.checked;
    const allOk = isAmtOk && isNameOk && isEmailOk && isPrivOk;
    submitBtn.disabled = !allOk;

    if (submitHint) {
      if (allOk) {
        submitHint.className = 'checkout-submit-hint ready';
        submitHint.textContent = isEn
          ? '✓ All required fields are valid: you can confirm your donation now.'
          : '✓ Tutti i campi obbligatori sono completi: puoi confermare la donazione.';
      } else {
        const missing = [];
        if (!isAmtOk) missing.push(isEn ? 'Valid amount (min. €5)' : 'Importo valido (min. 5 €)');
        if (!isNameOk) missing.push(isEn ? 'First & Last Name' : 'Nome e Cognome');
        if (!isEmailOk) missing.push(isEn ? 'Valid email' : 'Email valida');
        if (!isPrivOk) missing.push(isEn ? 'Privacy consent' : 'Consenso Privacy');
        submitHint.className = 'checkout-submit-hint';
        submitHint.textContent = isEn
          ? `To enable confirmation, complete: ${missing.join(' • ')}.`
          : `Per abilitare la conferma, completa: ${missing.join(' • ')}.`;
      }
    }
  }

  amountInput.addEventListener('input', () => { validateAmount(); checkOverallValidity(); });
  nameInput.addEventListener('input', () => { validateName(); checkOverallValidity(); });
  emailInput.addEventListener('input', () => { validateEmail(); checkOverallValidity(); });
  nameInput.addEventListener('blur', validateName);
  emailInput.addEventListener('blur', validateEmail);
  privacyCheck.addEventListener('change', checkOverallValidity);
  if (anonCheck) {
    anonCheck.addEventListener('change', syncAnonVisual);
    syncAnonVisual();
  }

  document.addEventListener('unito:langchange', () => {
    if (amountInput.value) validateAmount();
    if (nameInput.value.trim()) validateName();
    if (emailInput.value.trim()) validateEmail();
    checkOverallValidity();
  });

  checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateAmount() || !validateName() || !validateEmail() || !privacyCheck.checked) return;

    const lang = sessionStorage.getItem('unito_lang') || 'it';
    document.getElementById('checkout-main-grid').style.display = 'none';
    const receiptBox = document.getElementById('checkout-receipt-box');
    receiptBox.style.display = 'block';
    document.getElementById('receipt-donor-name').textContent = anonCheck.checked
      ? (lang === 'en'
          ? `${nameInput.value} (Displayed publicly as: Anonymous Backer)`
          : `${nameInput.value} (Visibile pubblicamente come: Donatore Anonimo)`)
      : nameInput.value;
    document.getElementById('receipt-donor-email').textContent = emailInput.value;
    document.getElementById('receipt-amount').textContent = `${Number(amountInput.value).toFixed(2).replace('.', ',')} €`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  checkOverallValidity();
}

/* --------------------------------------------------------------------------
   7. LOGICA PAGINA PROPONI PROGETTO: CALCOLATORE MATCH-FUNDING E CANDIDATURA
   -------------------------------------------------------------------------- */
function initProponiPage() {
  const slider = document.getElementById('match-budget-slider');
  if (!slider) return;

  const totalOut = document.getElementById('calc-total-budget');
  const commOut = document.getElementById('calc-community-share');
  const unitoOut = document.getElementById('calc-unito-share');

  function updateCalculator() {
    const total = Number(slider.value);
    const unitoMatch = Math.min(total / 2, 10000);
    const communityNeeded = total - unitoMatch;
    if (totalOut) totalOut.textContent = `${total.toLocaleString('it-IT')} €`;
    if (commOut) commOut.textContent = `${communityNeeded.toLocaleString('it-IT')} €`;
    if (unitoOut) unitoOut.textContent = `${unitoMatch.toLocaleString('it-IT')} €`;
  }

  slider.addEventListener('input', updateCalculator);
  updateCalculator();

  const propForm = document.getElementById('proponi-candidatura-form');
  if (propForm) {
    propForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = document.getElementById('prop-submit-btn');
      if (btn && btn.disabled) return;
      propForm.style.display = 'none';
      const successBox = document.getElementById('proponi-success-box');
      if (successBox) successBox.style.display = 'block';
    });
  }
}
