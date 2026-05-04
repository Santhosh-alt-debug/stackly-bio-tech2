'use strict';
/* ================================================================
   STACKLY BIOTECHNOLOGY — app.js
   Works across all separate pages:
   index.html | login.html | signup.html | 404.html
   dashboard.html | dashboard-researcher.html | dashboard-patient.html
================================================================ */

var PAGE = (function(){
  var f = window.location.pathname.split('/').pop() || 'index.html';
  return {
    home:       f === 'index.html' || f === '',
    login:      f === 'login.html',
    signup:     f === 'signup.html',
    is404:      f === '404.html',
    chooser:    f === 'dashboard.html',
    researcher: f === 'dashboard-researcher.html',
    patient:    f === 'dashboard-patient.html'
  };
}());

/* ── SPLASH (home only) ────────────────────────────────── */
if(PAGE.home){
  (function(){
    var splash = document.getElementById('splash');
    if(!splash) return;
    document.body.style.overflow = 'hidden';

    var bar   = document.getElementById('splash-bar');
    var start = null;
    var dur   = 1000;

    function step(ts){
      if(!start) start = ts;
      var pct = Math.min((ts - start) / dur * 100, 100);
      if(bar) bar.style.width = pct + '%';
      if(pct < 100) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);

    var tid = setTimeout(hide, 1200);
    setTimeout(function(){ if(splash.style.display !== 'none'){ clearTimeout(tid); hide(); } }, 1600);

    function hide(){
      splash.style.opacity = '0';
      splash.style.pointerEvents = 'none';
      document.body.style.overflow = '';
      setTimeout(function(){ splash.style.display = 'none'; runCounters(); }, 420);
    }
  }());
}

/* ── LOGO CLICK → splash + reload home ────────────────── */
(function(){
  var logos = ['nav-logo','flogo','chlogo','rlogo','plogo'];
  logos.forEach(function(id){
    var el = document.getElementById(id);
    if(!el) return;
    el.addEventListener('click', function(e){
      if(PAGE.home){
        e.preventDefault();
        window.scrollTo({top:0, behavior:'smooth'});
        /* re-run splash */
        var splash = document.getElementById('splash');
        if(splash){
          splash.style.display = 'flex';
          splash.style.opacity = '1';
          splash.style.pointerEvents = 'all';
          document.body.style.overflow = 'hidden';
          var bar = document.getElementById('splash-bar');
          if(bar){ bar.style.width = '0'; void bar.offsetWidth; }
          var start = null;
          function step(ts){ if(!start) start=ts; var p=Math.min((ts-start)/1000*100,100); if(bar) bar.style.width=p+'%'; if(p<100) requestAnimationFrame(step); }
          requestAnimationFrame(step);
          setTimeout(function(){
            splash.style.opacity='0'; splash.style.pointerEvents='none';
            document.body.style.overflow='';
            setTimeout(function(){ splash.style.display='none'; },420);
          },1200);
        }
      }
      /* else: let default href navigate to index.html */
    });
  });
}());

/* ── NAVBAR SCROLL (home only) ─────────────────────────── */
if(PAGE.home){
  (function(){
    var nav = document.getElementById('navbar');
    if(!nav) return;

    function tick(){
      nav.classList.toggle('scrolled', window.scrollY > 40);
      var secs = document.querySelectorAll('section[id]');
      var cur = '';
      secs.forEach(function(s){ if(s.getBoundingClientRect().top <= 90) cur = s.id; });
      document.querySelectorAll('.nav-link').forEach(function(l){
        var href = l.getAttribute('href') || '';
        l.classList.toggle('active', href === '#' + cur);
      });
    }
    window.addEventListener('scroll', tick, {passive:true});
    tick();
  }());
}

/* ── SMOOTH SCROLL for anchor links (home only) ────────── */
if(PAGE.home){
  document.addEventListener('click', function(e){
    var a = e.target.closest('a[href^="#"]');
    if(!a) return;
    var id = a.getAttribute('href').slice(1);
    var target = document.getElementById(id);
    if(!target) return;
    e.preventDefault();
    var top = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({top:top, behavior:'smooth'});
    closeMenu();
  });
}

/* ── HAMBURGER ─────────────────────────────────────────── */
(function(){
  var btn  = document.getElementById('hamburger');
  var list = document.getElementById('nav-list');
  if(!btn || !list) return;

  btn.addEventListener('click', function(){
    list.classList.toggle('open');
    var spans = btn.querySelectorAll('span');
    if(list.classList.contains('open')){
      spans[0].style.transform = 'rotate(45deg) translate(5px,5px)';
      spans[1].style.opacity   = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
    } else {
      resetHam();
    }
  });

  document.addEventListener('click', function(e){
    if(!btn.contains(e.target) && !list.contains(e.target)){
      list.classList.remove('open');
      resetHam();
    }
  });

  function resetHam(){
    btn.querySelectorAll('span').forEach(function(s){ s.style.transform=''; s.style.opacity=''; });
  }
}());

function closeMenu(){
  var list = document.getElementById('nav-list');
  if(list) list.classList.remove('open');
}

/* ── SCROLL-TO-TOP BUTTON ──────────────────────────────── */
if(PAGE.home){
  (function(){
    var btn = document.getElementById('stbtn');
    if(!btn) return;
    window.addEventListener('scroll', function(){ btn.classList.toggle('show', window.scrollY > 400); }, {passive:true});
    btn.addEventListener('click', function(){ window.scrollTo({top:0, behavior:'smooth'}); });
  }());
}

/* ── COUNTER ANIMATION ─────────────────────────────────── */
function runCounters(){
  document.querySelectorAll('.hn').forEach(function(el){
    var t = parseInt(el.getAttribute('data-t'), 10);
    if(isNaN(t)) return;
    var c = 0, step = Math.ceil(t / 55);
    var timer = setInterval(function(){
      c = Math.min(c + step, t);
      el.textContent = c.toLocaleString();
      if(c >= t) clearInterval(timer);
    }, 28);
  });
}

/* ── HERO PARTICLES (home only) ────────────────────────── */
if(PAGE.home){
  (function(){
    var c = document.getElementById('ptc');
    if(!c) return;
    for(var i = 0; i < 20; i++){
      var d = document.createElement('div');
      var sz  = (Math.random() * 4 + 2).toFixed(1);
      var col = Math.random() > 0.5 ? '#00e5c0' : '#7c3aed';
      var dur = (Math.random() * 6 + 4).toFixed(1);
      d.style.cssText =
        'position:absolute;width:' + sz + 'px;height:' + sz + 'px;' +
        'left:' + (Math.random() * 100).toFixed(0) + '%;' +
        'top:'  + (Math.random() * 100).toFixed(0) + '%;' +
        'border-radius:50%;background:' + col + ';' +
        'opacity:' + (Math.random() * 0.22 + 0.05).toFixed(2) + ';' +
        'animation:nfpf ' + dur + 's ease-in-out infinite alternate;';
      c.appendChild(d);
    }
  }());
}

/* ── SCROLL REVEAL ─────────────────────────────────────── */
(function(){
  var sel = '.scard,.tmc,.tcard,.bcard,.rcard,.pcard,.cic,.pillar,.rfeat,.kcard,.dbcard,.chcard';
  var els = Array.from(document.querySelectorAll(sel));
  if(!els.length) return;
  els.forEach(function(el){ el.classList.add('rv'); });
  var obs = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add('in'); obs.unobserve(en.target); }
    });
  }, {threshold:0.1});
  els.forEach(function(el){ obs.observe(el); });
}());

/* ── BLOG FILTER & SEARCH (home only) ─────────────────── */
if(PAGE.home){
  (function(){
    var filters = Array.from(document.querySelectorAll('.bf'));
    var cards   = Array.from(document.querySelectorAll('.bcard'));
    var search  = document.getElementById('bq');
    var active  = 'all';

    function apply(){
      var q = search ? search.value.toLowerCase() : '';
      cards.forEach(function(c){
        var mf = active === 'all' || c.getAttribute('data-c') === active;
        var mq = !q || c.textContent.toLowerCase().indexOf(q) !== -1;
        c.style.display = (mf && mq) ? '' : 'none';
      });
    }

    filters.forEach(function(btn){
      btn.addEventListener('click', function(){
        filters.forEach(function(b){ b.classList.remove('active'); });
        btn.classList.add('active');
        active = btn.getAttribute('data-fc');
        apply();
      });
    });
    if(search) search.addEventListener('input', apply);
  }());
}

/* ── CONTACT FORM (home only) ──────────────────────────── */
if(PAGE.home){
  (function(){
    var form = document.getElementById('cform');
    if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var btn  = document.getElementById('cfbtn');
      var orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
      btn.disabled  = true;
      setTimeout(function(){
        btn.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent!';
        btn.style.background = 'linear-gradient(135deg,#10b981,#059669)';
        form.reset();
        setTimeout(function(){ btn.innerHTML = orig; btn.disabled = false; btn.style.background = ''; }, 3000);
      }, 1800);
    });
  }());
}

/* ── NEWSLETTER (home only) ────────────────────────────── */
if(PAGE.home){
  (function(){
    var form = document.getElementById('nlf');
    if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var btn  = form.querySelector('button');
      var orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-check"></i>';
      btn.style.background = '#10b981';
      form.reset();
      setTimeout(function(){ btn.innerHTML = orig; btn.style.background = ''; }, 3000);
    });
  }());
}

/* ── LOGIN PAGE ────────────────────────────────────────── */
if(PAGE.login){
  (function(){
    /* 4 role tabs: researcher, patient, admin, user */
    var roleMap = {lr:'researcher', lp:'patient'};
    var lrole   = document.getElementById('lrole');

    function setRole(r){
      if(lrole) lrole.value = r;
      Object.keys(roleMap).forEach(function(k){
        var el = document.getElementById(k);
        if(el) el.classList.toggle('active', roleMap[k] === r);
      });
    }
    Object.keys(roleMap).forEach(function(k){
      var el = document.getElementById(k);
      if(el) el.addEventListener('click', function(){ setRole(roleMap[k]); });
    });

    /* password eye */
    var leye = document.getElementById('leye');
    var lpw  = document.getElementById('lpw');
    if(leye && lpw){
      leye.addEventListener('click', function(){
        var show = lpw.type === 'password';
        lpw.type = show ? 'text' : 'password';
        leye.querySelector('i').className = show ? 'fas fa-eye-slash' : 'fas fa-eye';
      });
    }

    /* submit — go DIRECTLY to the correct dashboard */
    var form = document.getElementById('lform');
    var lerr = document.getElementById('lerr');
    var lbtn = document.getElementById('lbtn');
    if(!form) return;

    form.addEventListener('submit', function(e){
      e.preventDefault();
      var email = document.getElementById('lemail') ? document.getElementById('lemail').value.trim() : '';
      var pw    = document.getElementById('lpw')    ? document.getElementById('lpw').value            : '';

      if(!email || !pw){
        if(lerr) lerr.classList.remove('hidden');
        return;
      }
      if(lerr) lerr.classList.add('hidden');

      lbtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Signing In...';
      lbtn.disabled  = true;

      setTimeout(function(){
        var role = lrole ? lrole.value : 'researcher';
        sessionStorage.setItem('sl_role',  role);
        sessionStorage.setItem('sl_email', email);
        /* directly to correct dashboard — no chooser */
        if(role === 'researcher')   window.location.href = 'dashboard-researcher.html';
        else if(role === 'patient') window.location.href = 'dashboard-patient.html';
        else                        window.location.href = 'dashboard-researcher.html';
      }, 1200);
    });
  }());
}

/* ── SIGNUP PAGE ───────────────────────────────────────── */
if(PAGE.signup){
  (function(){
    /* 4 role tabs: researcher, patient, admin, user */
    var roleMap = {sr:'researcher', sp:'patient'};
    var srole   = document.getElementById('srole');

    function setRole(r){
      if(srole) srole.value = r;
      Object.keys(roleMap).forEach(function(k){
        var el = document.getElementById(k);
        if(el) el.classList.toggle('active', roleMap[k] === r);
      });
    }
    Object.keys(roleMap).forEach(function(k){
      var el = document.getElementById(k);
      if(el) el.addEventListener('click', function(){ setRole(roleMap[k]); });
    });

    /* password eye */
    var seye = document.getElementById('seye');
    var spw  = document.getElementById('spw');
    if(seye && spw){
      seye.addEventListener('click', function(){
        var show = spw.type === 'password';
        spw.type = show ? 'text' : 'password';
        seye.querySelector('i').className = show ? 'fas fa-eye-slash' : 'fas fa-eye';
      });
    }

    /* password strength */
    var pfill = document.getElementById('pwfill');
    var plbl  = document.getElementById('pwlbl');
    if(spw){
      spw.addEventListener('input', function(){
        var v = spw.value, sc = 0;
        if(v.length >= 8)           sc++;
        if(/[A-Z]/.test(v))         sc++;
        if(/[0-9]/.test(v))         sc++;
        if(/[^A-Za-z0-9]/.test(v))  sc++;
        var lv = [
          {w:'0%',  c:'#ef4444', t:'Too weak'},
          {w:'25%', c:'#ef4444', t:'Weak'},
          {w:'50%', c:'#f59e0b', t:'Fair'},
          {w:'75%', c:'#3b82f6', t:'Good'},
          {w:'100%',c:'#10b981', t:'Strong'}
        ][sc];
        if(pfill){ pfill.style.width = lv.w; pfill.style.background = lv.c; }
        if(plbl) plbl.textContent = lv.t;
      });
    }

    /* submit — go DIRECTLY to the correct dashboard */
    var form = document.getElementById('sform');
    if(!form) return;

    form.addEventListener('submit', function(e){
      e.preventDefault();
      var p1 = document.getElementById('spw')  ? document.getElementById('spw').value  : '';
      var p2 = document.getElementById('scpw') ? document.getElementById('scpw').value : '';
      if(p1 !== p2){ alert('Passwords do not match. Please try again.'); return; }

      var btn  = form.querySelector('[type=submit]');
      var orig = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
      btn.disabled  = true;

      setTimeout(function(){
        var role = srole ? srole.value : 'researcher';
        sessionStorage.setItem('sl_role', role);
        btn.innerHTML = orig;
        btn.disabled  = false;
        /* directly to correct dashboard — no chooser */
        if(role === 'researcher')   window.location.href = 'dashboard-researcher.html';
        else if(role === 'patient') window.location.href = 'dashboard-patient.html';
        else                        window.location.href = 'dashboard-researcher.html';
      }, 1300);
    });
  }());
}

/* ── DASHBOARD CHOOSER ─────────────────────────────────── */
if(PAGE.chooser){
  (function(){
    /* if not logged in, redirect to login */
    if(!sessionStorage.getItem('sl_email') && !sessionStorage.getItem('sl_role')){
      window.location.href = 'login.html';
      return;
    }
    var btn = document.getElementById('chlo');
    if(btn){
      btn.addEventListener('click', function(){
        sessionStorage.clear();
        window.location.href = 'index.html';
      });
    }
  }());
}

/* ── RESEARCHER DASHBOARD ──────────────────────────────── */
if(PAGE.researcher){
  (function(){
    if(!sessionStorage.getItem('sl_role')){
      window.location.href = 'login.html';
      return;
    }
    /* tab switching */
    var tabs = document.querySelectorAll('#rtabs .dbt');
    tabs.forEach(function(tab){
      tab.addEventListener('click', function(e){
        e.preventDefault();
        tabs.forEach(function(t){ t.classList.remove('active'); });
        tab.classList.add('active');
      });
    });
    /* logout */
    var btn = document.getElementById('rlo');
    if(btn){
      btn.addEventListener('click', function(){
        sessionStorage.clear();
        window.location.href = 'index.html';
      });
    }
  }());
}

/* ── PATIENT DASHBOARD ─────────────────────────────────── */
if(PAGE.patient){
  (function(){
    if(!sessionStorage.getItem('sl_role')){
      window.location.href = 'login.html';
      return;
    }
    /* tab switching */
    var tabs = document.querySelectorAll('#ptabs .dbt');
    tabs.forEach(function(tab){
      tab.addEventListener('click', function(e){
        e.preventDefault();
        tabs.forEach(function(t){ t.classList.remove('active'); });
        tab.classList.add('active');
      });
    });
    /* logout */
    var btn = document.getElementById('plo');
    if(btn){
      btn.addEventListener('click', function(){
        sessionStorage.clear();
        window.location.href = 'index.html';
      });
    }
  }());
}