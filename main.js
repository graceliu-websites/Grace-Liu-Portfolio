// SIDE BAR & TOGGLE// 

const SITE_ROOT = document.currentScript
    ? new URL('./', document.currentScript.src).href
    : new URL('./', window.location.href).href;

document.addEventListener('DOMContentLoaded', () => {
    const sidebarContainer = document.getElementById('sidebar-container');
    const content = document.querySelector('.content');
    const openBtn = document.getElementById('sidebar-open-btn');

    function toggleSidebar() {
        if (!sidebarContainer) return;
        const isCollapsed = sidebarContainer.classList.toggle('collapsed');
        if (content) content.classList.toggle('expanded');
        if (openBtn) openBtn.classList.toggle('hidden', !isCollapsed);
    }

    if (openBtn) {
        openBtn.addEventListener('click', toggleSidebar);
    }

    // Start with the sidebar closed (no slide-out animation on page load)
    if (sidebarContainer) {
        const noAnim = [sidebarContainer, content].filter(Boolean);
        noAnim.forEach(el => (el.style.transition = 'none'));
        sidebarContainer.classList.add('collapsed');
        if (content) content.classList.add('expanded');
        if (openBtn) openBtn.classList.remove('hidden');
        void sidebarContainer.offsetWidth; // flush styles
        noAnim.forEach(el => (el.style.transition = ''));
    }

    if (sidebarContainer) {
        fetch(SITE_ROOT + 'sidebar.html')
            .then(res => {
                if (!res.ok) throw new Error('Sidebar file not found');
                return res.text();
            })
            .then(html => {
                sidebarContainer.innerHTML = html;

                // sidebar.html is written with "../" paths; point them at the site root
                sidebarContainer.querySelectorAll('[href^="../"], [src^="../"]').forEach(el => {
                    const attr = el.hasAttribute('href') ? 'href' : 'src';
                    el.setAttribute(attr, SITE_ROOT + el.getAttribute(attr).slice(3));
                });

                const toggleBtn = document.getElementById('sidebar-toggle-btn');
                if (toggleBtn) {
                    toggleBtn.addEventListener('click', toggleSidebar);
                }

                highlightActiveNav();
            })
            .catch(err => console.error(err));
    }
});

// Helper to highlight the active menu item based on current URL
function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const linkMap = {
        'index.html': 'nav-dashboard',
        'about.html': 'nav-about',
        'techtronics.html': 'nav-techtronics',
        'shellfund.html': 'nav-shellfund',
        'treasora.html': 'nav-treasora',
        'simulator.html': 'nav-simulator'
    };

    const targetId = linkMap[currentPage];
    if (targetId) {
        const activeLink = document.getElementById(targetId);
        if (activeLink) {
            activeLink.classList.add('active');
            const group = activeLink.closest('details');
            if (group) group.open = true;
        }
    }
}

// --------------------------

// SHELLFUND VIDEO TOGGLE

// --------------------------

const video = document.getElementById('myVideo');

if (video) {
  function playVideo() {
    video.play();
  }

  function pauseVideo() {
    video.pause();
  }

  video.addEventListener('ended', () => {
    alert('Thanks for watching! Feel free to subscribe.');
  });
  
  video.volume = 0.5;
}

document.addEventListener('DOMContentLoaded', () => {
  const greenRobot = document.getElementById('greenRobot');

  if (greenRobot) {
    greenRobot.addEventListener('click', () => {
      greenRobot.style.animation = 'none';

      greenRobot.classList.remove('user-click-bounce');
      
      void greenRobot.offsetWidth; 
      
      greenRobot.classList.add('user-click-bounce');
    });
  }
});

// --------------------------

// TECHTRONICS ACCORDION TOOGLE

// --------------------------

function toggleAccordion(headerElement) {
    const accordionItem = headerElement.parentElement;
    
    accordionItem.classList.toggle('is-open');
}

function openSlot(slotId) {
  document.querySelectorAll('.menu-item').forEach(button => {
    button.classList.remove('active');
  });
  
  event.currentTarget.classList.add('active');
  
  console.log("Opening slot: " + slotId);
}

// _____________________

// SHELLFUND MENU ITEMS

// ---------------------

function openSlot(slotId) {
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.classList.remove('active');
    });

    const clickedButton = document.querySelector(`[onclick="openSlot('${slotId}')"]`);
    if (clickedButton) {
        clickedButton.classList.add('active');
    }

    const contentBlocks = document.querySelectorAll('.menu-tab-content');
    contentBlocks.forEach(block => {
        block.classList.remove('active');
    });

    const targetBlock = document.getElementById(slotId);
    if (targetBlock) {
        targetBlock.classList.add('active');
    }
}

// ______________________________________

// TECHTRONICS INFO ARCHIETECTURE TOGGLE

// --------------------------------------

function switchGraph(view) {
    const btnDesktop = document.getElementById('btn-desktop');
    const btnMobile = document.getElementById('btn-mobile');
    const slideDesktop = document.getElementById('slide-desktop');
    const slideMobile = document.getElementById('slide-mobile');

    if (view === 'mobile') {
        btnMobile.classList.add('active');
        btnDesktop.classList.remove('active');
        slideMobile.classList.add('active');
        slideDesktop.classList.remove('active');
    } else {
        btnDesktop.classList.add('active');
        btnMobile.classList.remove('active');
        slideDesktop.classList.add('active');
        slideMobile.classList.remove('active');
    }
}

function openGraphModal() {
    const activeImg = document.querySelector('.graph-slide.active .graph-img');
    const modal = document.getElementById('graphModal');
    const modalImg = document.getElementById('modalImg');

    if (activeImg) {
        modalImg.src = activeImg.src;
        modal.classList.add('is-open');
    }
}

function closeGraphModal(event) {
    const modal = document.getElementById('graphModal');
    
    // If triggered by click, prevent closing when clicking the image itself
    if (event && event.target === document.getElementById('modalImg')) {
        return;
    }
    
    modal.classList.remove('is-open');
}

document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' || event.key === 'Esc') {
        const modal = document.getElementById('graphModal');
        if (modal && modal.classList.contains('is-open')) {
            modal.classList.remove('is-open');
        }
    }
});

// TECHTRONICS Animations

document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Slide in when any part is on screen, reset once fully off screen
      entry.target.classList.toggle('active', entry.isIntersecting);
    });
  }, {
    root: null,
    threshold: 0,
    rootMargin: '0px 0px -10% 0px' /* waits until the item is slightly inside the viewport */
  });

  document.querySelectorAll('.reveal-right').forEach(el => observer.observe(el));
});

/* ===== UX STORYBOARDS (ABOUT PAGE) ===== */
(function () {
    var section = document.querySelector('.storyboard-section');
    if (!section) return;

    var ring = section.querySelector('.storyboard-ring');
    var cards = Array.prototype.slice.call(section.querySelectorAll('.storyboard-card'));
    var dots = Array.prototype.slice.call(section.querySelectorAll('.storyboard-dot-btn'));
    var prevBtn = section.querySelector('#storyboard-prev');
    var nextBtn = section.querySelector('#storyboard-next');
    var playBtn = section.querySelector('#storyboard-play');
    var counter = section.querySelector('#storyboard-count');
    var stage = section.querySelector('.storyboard-stage');
    if (!ring || !cards.length || !prevBtn || !nextBtn || !playBtn || !counter || !stage) return;

    var count = cards.length;
    var index = 0;
    var timer = null;
    var visible = true;
    var hovering = false;
    var userPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function mod(n, m) { return ((n % m) + m) % m; }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function render() {
        ring.style.setProperty('--turn', index);
        cards.forEach(function (card, i) {
            card.setAttribute('data-pos', mod(i - index, count));
        });
        var active = mod(index, count);
        dots.forEach(function (d, i) {
            d.setAttribute('aria-current', i === active ? 'true' : 'false');
        });
        counter.textContent = pad(active + 1) + ' / ' + pad(count);
    }

    function go(delta) { index += delta; render(); }

    function goTo(target) {
        // take the shortest way round
        go(mod(target - index + count / 2, count) - count / 2);
    }

    function stop() {
        if (timer) { clearInterval(timer); timer = null; }
    }

    function start() {
        stop();
        if (!userPaused && !hovering && visible) {
            timer = setInterval(function () { go(1); }, 6000);
        }
    }

    function syncPlayButton() {
        playBtn.innerHTML = userPaused
            ? '<i class="fa-solid fa-play" aria-hidden="true"></i>'
            : '<i class="fa-solid fa-pause" aria-hidden="true"></i>';
        playBtn.setAttribute('aria-label', userPaused ? 'Start automatic rotation' : 'Pause automatic rotation');
        counter.setAttribute('aria-live', userPaused ? 'polite' : 'off');
    }

    prevBtn.addEventListener('click', function () { go(-1); start(); });
    nextBtn.addEventListener('click', function () { go(1); start(); });

    dots.forEach(function (d, i) {
        d.addEventListener('click', function () { goTo(i); start(); });
    });

    playBtn.addEventListener('click', function () {
        userPaused = !userPaused;
        syncPlayButton();
        start();
    });

    // pause while the pointer or keyboard focus is inside the section
    stage.addEventListener('mouseenter', function () { hovering = true; stop(); });
    stage.addEventListener('mouseleave', function () { hovering = false; start(); });
    section.addEventListener('focusin', function () { hovering = true; stop(); });
    section.addEventListener('focusout', function () { hovering = false; start(); });

    section.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { go(-1); start(); }
        if (e.key === 'ArrowRight') { go(1); start(); }
    });

    // only rotate while the section is on screen
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
            if (visible) { start(); } else { stop(); }
        }).observe(section);
    }

    syncPlayButton();
    render();
    start();
})();

/* ===== HOLOGRAPHIC STORYBOARD ===== */

(function () {
    var section = document.querySelector('.holo-section');
    if (!section) return;

    var ring = section.querySelector('.holo-ring');
    var cards = Array.prototype.slice.call(ring.querySelectorAll('.holo-card'));
    var dots = Array.prototype.slice.call(section.querySelectorAll('.holo-dot-btn'));
    var prevBtn = section.querySelector('#holo-prev');
    var nextBtn = section.querySelector('#holo-next');
    var playBtn = section.querySelector('#holo-play');
    var counter = section.querySelector('#holo-count');
    var stage = section.querySelector('.holo-stage');

    var count = cards.length;
    var index = 0;
    var timer = null;
    var visible = true;
    var hovering = false;
    var userPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function mod(n, m) { return ((n % m) + m) % m; }
    function pad(n) { return (n < 10 ? '0' : '') + n; }

    function render() {
        ring.style.setProperty('--turn', index);
        cards.forEach(function (card, i) {
            card.setAttribute('data-pos', mod(i - index, count));
        });
        var active = mod(index, count);
        dots.forEach(function (d, i) {
            d.setAttribute('aria-current', i === active ? 'true' : 'false');
        });
        counter.textContent = pad(active + 1) + ' / ' + pad(count);
    }

    function go(delta) { index += delta; render(); }

    function goTo(target) {
        // take the shortest way round the ring
        go(mod(target - index + count / 2, count) - count / 2);
    }

    function stop() {
        if (timer) { clearInterval(timer); timer = null; }
    }

    function start() {
        stop();
        if (!userPaused && !hovering && visible) {
            timer = setInterval(function () { go(1); }, 6000);
        }
    }

    function syncPlayButton() {
        playBtn.innerHTML = userPaused
            ? '<i class="fa-solid fa-play" aria-hidden="true"></i>'
            : '<i class="fa-solid fa-pause" aria-hidden="true"></i>';
        playBtn.setAttribute('aria-label', userPaused ? 'Start automatic rotation' : 'Pause automatic rotation');
        counter.setAttribute('aria-live', userPaused ? 'polite' : 'off');
    }

    prevBtn.addEventListener('click', function () { go(-1); start(); });
    nextBtn.addEventListener('click', function () { go(1); start(); });

    dots.forEach(function (d, i) {
        d.addEventListener('click', function () { goTo(i); start(); });
    });

    cards.forEach(function (card, i) {
        card.addEventListener('click', function () {
            if (card.getAttribute('data-pos') !== '0') { goTo(i); start(); }
        });
    });

    playBtn.addEventListener('click', function () {
        userPaused = !userPaused;
        syncPlayButton();
        start();
    });

    // pause while the pointer or keyboard focus is inside the section
    stage.addEventListener('mouseenter', function () { hovering = true; stop(); });
    stage.addEventListener('mouseleave', function () { hovering = false; start(); });
    section.addEventListener('focusin', function () { hovering = true; stop(); });
    section.addEventListener('focusout', function () { hovering = false; start(); });

    section.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') { go(-1); start(); }
        if (e.key === 'ArrowRight') { go(1); start(); }
    });

    // only rotate while the section is on screen
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
            visible = entries[0].isIntersecting;
            if (visible) { start(); } else { stop(); }
        }).observe(section);
    }

    syncPlayButton();
    render();
    start();
})();

/* ===== FEATURED PROJECTS: TWO HOLOGRAPHIC RINGS (HOME PAGE) ===== */

(function () {
    var groups = [].slice.call(document.querySelectorAll('[data-ring]'));
    if (!groups.length) return;

    function mod(n, m) { return ((n % m) + m) % m; }

    groups.forEach(function (group) {
        var stage = group.querySelector('.proj-stage');
        var ring = group.querySelector('.proj-ring');
        var cards = [].slice.call(group.querySelectorAll('.project-card-link'));
        var dotsBox = group.querySelector('.proj-dots');
        var prevBtn = group.querySelector('[data-act="prev"]');
        var nextBtn = group.querySelector('[data-act="next"]');
        var playBtn = group.querySelector('[data-act="play"]');
        var counter = group.querySelector('.proj-count');
        if (!stage || !ring || !cards.length || !dotsBox) return;

        var count = cards.length;
        var interval = parseInt(group.getAttribute('data-interval'), 10) || 5000;
        var delay = parseInt(group.getAttribute('data-delay'), 10) || 0;   // staggers the two rings
        var index = 0;
        var timer = null;
        var delayTimer = null;
        var visible = true;
        var userPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        var pair = count === 2;   // two cards: ease between them instead of spinning
        ring.style.setProperty('--step', (pair ? 58 : 360 / count) + 'deg');
        cards.forEach(function (c, i) { c.style.setProperty('--n', i); });

        // build the dots for however many cards this ring has
        var dots = cards.map(function (_, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'proj-dot';
            b.setAttribute('aria-label', 'Show project ' + (i + 1));
            b.addEventListener('click', function () { goTo(i); restart(); });
            dotsBox.appendChild(b);
            return b;
        });

        function render() {
            ring.style.setProperty('--turn', index);
            var cur = mod(index, count);
            cards.forEach(function (c, i) {
                c.setAttribute('data-pos', mod(i - index, count));
            });
            dots.forEach(function (d, i) {
                d.setAttribute('aria-current', i === cur ? 'true' : 'false');
            });
            if (counter) counter.textContent = (cur + 1) + ' / ' + count;
        }

        function go(d) {
            index = pair ? (mod(index, 2) === 0 ? 1 : 0) : index + d;
            render();
        }

        function goTo(target) {
            if (pair) { index = target; render(); return; }
            // shortest way round the ring
            var d = mod(target - index, count);
            if (d > count / 2) d -= count;
            go(d);
}

        function stop() {
            clearInterval(timer);
            timer = null;
            clearTimeout(delayTimer);
            delayTimer = null;
        }

        function start(wait) {
            if (userPaused || !visible || timer || delayTimer) return;
            delayTimer = setTimeout(function () {
                delayTimer = null;
                timer = setInterval(function () { go(1); }, interval);
            }, wait || 0);
        }

        function restart() { stop(); start(); }

        function updatePlayUi() {
            if (!playBtn) return;
            playBtn.setAttribute('aria-label', userPaused ? 'Start automatic rotation' : 'Pause automatic rotation');
            var ic = playBtn.querySelector('i');
            if (ic) {
                ic.classList.toggle('fa-pause', !userPaused);
                ic.classList.toggle('fa-play', userPaused);
            }
        }

        if (prevBtn) prevBtn.addEventListener('click', function () { go(-1); restart(); });
        if (nextBtn) nextBtn.addEventListener('click', function () { go(1); restart(); });

        if (playBtn) {
            playBtn.addEventListener('click', function () {
                userPaused = !userPaused;
                updatePlayUi();
                if (userPaused) stop(); else start();
            });
        }

        // clicking a side card brings it to the front instead of opening it
        cards.forEach(function (c, i) {
            c.addEventListener('click', function (e) {
                if (c.getAttribute('data-pos') !== '0') {
                    e.preventDefault();
                    goTo(i);
                    restart();
                }
            });
        });

        // pause while the pointer or keyboard focus is on this ring
        stage.addEventListener('mouseenter', stop);
        stage.addEventListener('mouseleave', function () { start(); });
        group.addEventListener('focusin', stop);
        group.addEventListener('focusout', function () { start(); });

        // only rotate while on screen
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                visible = entries[0].isIntersecting;
                if (visible) start(delay); else stop();
            }, { threshold: 0.2 }).observe(stage);
        }

        updatePlayUi();
        render();
    });
})();

// Hero title: domino hop
(function () {
    var title = document.querySelector('.hero-title');
    if (!title) return;

    var host = title.querySelector('em') || title;
    var text = title.textContent.trim();
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // keep the heading readable for screen readers
    title.setAttribute('aria-label', text);
    host.textContent = '';

    // wrap each word, then each letter
    var n = 0;
    var words = text.split(/\s+/);
    words.forEach(function (word, w) {
        var wordEl = document.createElement('span');
        wordEl.className = 'dw';
        wordEl.setAttribute('aria-hidden', 'true');
        word.split('').forEach(function (ch) {
            var letter = document.createElement('span');
            letter.className = 'dl';
            letter.style.setProperty('--i', n++);
            letter.textContent = ch;
            wordEl.appendChild(letter);
        });
        host.appendChild(wordEl);
        if (w < words.length - 1) host.appendChild(document.createTextNode(' '));
    });

        // sparkle icon travels with the last word and jumps last in the wave
    var sparkle = title.querySelector('.hero-sparkle');
    if (sparkle) {
        host.lastChild.appendChild(sparkle);
        sparkle.classList.add('dl');
        sparkle.style.setProperty('--i', n++);
    }

    var letters = title.querySelectorAll('.dl');
    var last = sparkle ? sparkle.querySelector('.s5') : letters[letters.length - 1];
    var playing = false;

    function play() {
        if (reduce || playing) return;
        playing = true;
        title.classList.add('is-hopping');
    }

    last.addEventListener('animationend', function () {
        title.classList.remove('is-hopping');
        playing = false;
    });

    title.addEventListener('mouseenter', play);
    setTimeout(play, 900);   // wait for the hero to finish sliding in
})();

/* ---- project pager: the one list of projects. Edit order / names here only. ---- */
(function () {
    const PROJECTS = [
        { id: 'treasora',        name: 'Treasora',                href: '../treasora/treasora.html' },
        { id: 'date-everything', name: 'Date Everything',         href: '../date-everything/date-everything.html' },
        { id: 'techtronics',     name: 'Techtronics',             href: '../techtronics/techtronics.html' },
        { id: 'shellfund',       name: 'ShellFund',               href: '../shellfund/shellfund.html' },
        { id: 'simulator',       name: "Ben & Jerry's Simulator", href: '../simulator/simulator.html' }
    ];

    function build() {
        const nav = document.querySelector('.project-pager');
        if (!nav) return;
        const i = PROJECTS.findIndex(p => p.id === nav.dataset.current);
        if (i < 0) return;
        const n = PROJECTS.length;
        const prev = PROJECTS[(i - 1 + n) % n];
        const next = PROJECTS[(i + 1) % n];
        nav.setAttribute('aria-label', 'More projects');
        nav.innerHTML =
            `<a class="pager-arrow" href="${prev.href}" aria-label="Previous project: ${prev.name}"><i class="fa-solid fa-arrow-left"></i></a>` +
            `<ul class="pager-dots">` +
            PROJECTS.map(p =>
                `<li><a class="pager-dot${p.id === nav.dataset.current ? ' is-current' : ''}" href="${p.href}" data-name="${p.name}" aria-label="${p.name}"${p.id === nav.dataset.current ? ' aria-current="page"' : ''}></a></li>`
            ).join('') +
            `</ul>` +
            `<a class="pager-arrow" href="${next.href}" aria-label="Next project: ${next.name}"><i class="fa-solid fa-arrow-right"></i></a>`;
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
    else build();
})();