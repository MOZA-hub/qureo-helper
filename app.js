/* مساعد التمارين — تطبيق بسيط يشتغل من غير سيرفر */
(function () {
  'use strict';

  var VARIANT = (window.APP_VARIANT === 'paid' || /(\?|&)v=paid/.test(location.search)) ? 'paid' : 'free';
  var FREE_TRIAL = !!window.APP_FREE_TRIAL;
  var PAID_URL = window.QH_PAID_URL || 'paid.html';
  var FREE_URL = window.QH_FREE_URL || 'index.html';
  var TEACHER_PHONE = '201276840850';
  var FREE_DAILY_LIMIT = 6;
  var FREE_MAX_LEVEL = 42;
  var YEARS = [
    { id: 'g10', name: 'أولى ثانوي' },
    { id: 'bac', name: 'بكالوريا' }
  ];
  function yearName(id) { for (var i = 0; i < YEARS.length; i++) if (YEARS[i].id === id) return YEARS[i].name; return ''; }
  function yearOf(lvl) {
    if (lvl <= 14) return ['g10'];
    if (lvl <= 17) return ['g10', 'g11'];
    if (lvl <= 28) return ['g11'];
    if (lvl <= 31) return ['g11', 'bac'];
    return ['bac'];
  }
  function curYear() { var y = sget('qh.year', ''); return yearName(y) ? y : 'g10'; }
  function fixYear() {
    var y = sget('qh.year', '');
    if (y && !yearName(y)) { sset('qh.year', ''); sset('qh.levels', 0); }
  }
  function levelName(n) {
    var list = ((window.CHAPTERS || {})[curYear()]) || [];
    var lv = list.filter(function (x) { return x.n === n; })[0];
    if (lv) return lv.title;
    var old = (window.LEVELS || []).filter(function (x) { return x.n === n; })[0];
    return old ? old.name : 'الفصل ' + n;
  }

  /* ---------- تخزين محلي ---------- */
  var mem = {};
  function sget(k, d) {
    try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : (k in mem ? mem[k] : d); }
    catch (e) { return k in mem ? mem[k] : d; }
  }
  function sset(k, v) {
    mem[k] = v;
    try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
  }
  function sdel(k) { delete mem[k]; try { localStorage.removeItem(k); } catch (e) {} }

  /* ---------- أدوات ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function digits(s) { return String(s || '').replace(/\D/g, ''); }
  function today() { return new Date().toISOString().slice(0, 10); }
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 2600);
  }
  function hash32(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
    return h >>> 0;
  }
  var ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  function normCode(s) { return String(s || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); }
  var API = 'https://kireo-codes.moza-moza11222.workers.dev';
  function openWa(url) { var w = null; try { w = window.open(url, '_blank'); } catch (e) { w = null; } if (!w) { location.href = url; } }
  function verifyCode(phone, code, item, cb) {
    var xhr = new XMLHttpRequest();
    xhr.open('POST', API + '/verify', true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4) return;
      if (xhr.status === 200) {
        var d = null;
        try { d = JSON.parse(xhr.responseText); } catch (e) { d = null; }
        if (d) { cb(null, d); return; }
      }
      cb(new Error('net'), null);
    };
    xhr.onerror = function () { cb(new Error('net'), null); };
    try { xhr.send(JSON.stringify({ phone: digits(phone), code: normCode(code), item: item || '' })); }
    catch (e) { cb(new Error('net'), null); }
  }

  /* ---------- الحالة ---------- */
  var user = sget('qh.user', null);
  var PRICE_CHAPTER = 5, PRICE_BUNDLE = 150;
  var unlocked = sget('qh.unlocked', null);
  if (!unlocked || typeof unlocked !== 'object') unlocked = { chapters: {}, bundle: null };
  if (!unlocked.chapters) unlocked.chapters = {};
  function saveUnlocked() { sset('qh.unlocked', unlocked); }
  function hasBundle() { return !!unlocked.bundle; }
  function chapterOpen(n) { return FREE_TRIAL || hasBundle() || !!(unlocked.chapters && unlocked.chapters[curYear() + '-' + n]); }
  function isPaid() { return hasBundle() || Object.keys(unlocked.chapters).length > 0; }
  function chapterList(year) {
    var y = year || curYear();
    var list = ((window.CHAPTERS || {})[y]) || [];
    if (list.length) return list.map(function (c) { return { n: c.n, title: c.title, kind: c.kind }; });
    var seen = {}, out = [];
    (window.EXERCISES || []).forEach(function (e) { if (e.year === y && !seen[e.lvl]) { seen[e.lvl] = 1; out.push({ n: e.lvl, title: levelName(e.lvl) }); } });
    out.sort(function (a, b) { return a.n - b.n; });
    return out;
  }
  function usageToday() { var u = sget('qh.usage', {}); return (u.date === today() ? u.count : 0); }
  function bumpUsage() {
    var u = sget('qh.usage', {});
    if (u.date !== today()) u = { date: today(), count: 0 };
    u.count += 1; sset('qh.usage', u);
    return u.count;
  }
  function history() { return sget('qh.history', []); }
  function addHistory(id) {
    var h = history().filter(function (x) { return x.id !== id; });
    h.unshift({ id: id, at: Date.now() });
    sset('qh.history', h.slice(0, 12));
  }

  /* ---------- البحث ---------- */
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[ًٌٍَُِّْ]/g, '');
  }
  function search(q) {
    var nq = norm(q).trim();
    var all = window.EXERCISES;
    if (!nq) return all;
    var words = nq.split(/\s+/).filter(Boolean);
    return all.map(function (ex) {
      var hay = norm(ex.title + ' ' + ex.tags.join(' ') + ' ' + ex.hint);
      var score = 0;
      words.forEach(function (w) { if (hay.indexOf(w) !== -1) score += w.length > 2 ? 2 : 1; });
      return { ex: ex, score: score };
    }).filter(function (r) { return r.score > 0; })
      .sort(function (a, b) { return b.score - a.score; })
      .map(function (r) { return r.ex; });
  }

  /* ---------- الرسم ---------- */
  var view = document.getElementById('view');
  function topStatus() {
    var el = document.getElementById('topStatus');
    document.getElementById('planName').textContent = hasBundle() ? 'باقة' : (isPaid() ? 'فصول مفتوحة' : 'مجانية');
    if (hasBundle()) { el.className = 'pill paid'; el.textContent = 'الباقة ✓'; }
    else if (isPaid()) { el.className = 'pill paid'; el.textContent = 'مفتوح ✓'; }
    else if (VARIANT === 'paid') { el.className = 'pill'; el.textContent = 'مش مفعّلة'; }
    else { el.className = 'pill'; el.textContent = 'متبقي ' + Math.max(0, FREE_DAILY_LIMIT - usageToday()) + ' النهاردة'; }
  }
  function route() {
    var h = location.hash || '#/home';
    fixYear();
    topStatus();
    if (!user) { renderRegister(); return; }
    if (h === '#/register') return renderRegister(true);
    if (h === '#/setup') return renderSetup();
    if (h.indexOf('#/q') === 0 && window.QH_Q && sget('qh.year', '') === 'bac' && (VARIANT === 'paid' || FREE_TRIAL) && (isPaid() || FREE_TRIAL)) return window.QH_Q.render(h, view);
    if (h === '#/finance') { if (!hasFinanceYear(sget('qh.year', ''))) { location.hash = '#/home'; return renderHome(); } return renderFinance(); }
    if (!sget('qh.year', '') || !Number(sget('qh.levels', 0))) return renderSetup();
    if (h === '#/activate' || h === '#/activate-all') { if (FREE_TRIAL) return renderHome(); if (h === '#/activate-all') return renderActivate(true); return renderActivate(false); }
    if (VARIANT === 'paid' && !isPaid() && !FREE_TRIAL) return renderActivate();
    if (h.indexOf('#/ex/') === 0) return renderExercise(h.slice(5));
    return renderHome();
  }

  function go(h) { if (location.hash !== h) { location.hash = h; } route(); }

  function renderRegister(edit) {
    view.innerHTML = [
      '<div class="card">',
      '<h1>' + (edit && user ? 'بياناتك' : 'سجّل بياناتك الأول') + '</h1>',
      '<p class="muted">الاسم ورقم التليفون والجيميل. البيانات دي بتتحفظ على تليفونك انت بس، ومش بتظهر لحد تاني.</p>',
      '<label for="fName">الاسم</label><input id="fName" autocomplete="name" value="' + esc(user && user.name || '') + '">',
      '<label for="fPhone">رقم التليفون (واتساب)</label><input id="fPhone" inputmode="tel" autocomplete="tel" value="' + esc(user && user.phone || '') + '" placeholder="01xxxxxxxxx">',
      '<label for="fMail">الجيميل</label><input id="fMail" inputmode="email" autocomplete="email" value="' + esc(user && user.email || '') + '">',
      '<div class="row" style="margin-top:16px"><button id="saveBtn">حفظ ومتابعة</button></div>',
      '<p class="err" id="errBox" hidden></p>',
      '</div>'
    ].join('');
    document.getElementById('saveBtn').addEventListener('click', function () {
      var name = document.getElementById('fName').value.trim();
      var phone = document.getElementById('fPhone').value.trim();
      var email = document.getElementById('fMail').value.trim();
      var err = document.getElementById('errBox');
      if (name.length < 2) { err.hidden = false; err.textContent = 'اكتب اسمك.'; return; }
      if (digits(phone).length < 10) { err.hidden = false; err.textContent = 'رقم التليفون لازم يكون 10 أرقام على الأقل.'; return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.hidden = false; err.textContent = 'اكتب جيميل صح.'; return; }
      user = { name: name, phone: phone, email: email, at: Date.now() };
      sset('qh.user', user);
      var list = sget('qh.students', []);
      list = list.filter(function (s) { return digits(s.phone) !== digits(phone); });
      list.push({ name: name, phone: phone, email: email, at: Date.now() });
      sset('qh.students', list);
      go('#/home');
    });
  }

  function planEx() {
    var y = sget('qh.year', ''), n = Number(sget('qh.levels', 0)) || 0;
    return window.EXERCISES.filter(function (ex) {
      return ex.year === y && (!n || ex.lvl <= n);
    }).sort(function (a, b) { return a.lvl - b.lvl; });
  }
  function solvedCount(list) {
    var c = 0;
    list.forEach(function (ex) { if (sget('qh.solved.' + ex.id, false)) c += 1; });
    return c;
  }

  function yearLevelCount(y) {
    var seen = {};
    (window.EXERCISES || []).forEach(function (ex) { if (ex.year === y) seen[ex.lvl] = 1; });
    return Object.keys(seen).length;
  }
  function renderSetup() {
    var y = sget('qh.year', '');
    var n = Number(sget('qh.levels', 0)) || 0;
    var totalCh = chapterList().length;
    var targets = [5, 10, 20, totalCh];
    var avail = y ? yearLevelCount(y) : 0;
    var capNote = (y && n && avail && n > avail)
      ? '<p class="muted" id="capNote">سنة ' + yearName(y) + ' فيها ' + avail + ' فصل بس، فهتشتغل على الـ' + avail + ' كلهم.</p>'
      : '';
    view.innerHTML = [
      '<div class="card">',
      '<h1>خطتك في التمارين</h1>',
      '<p class="muted">المنهج ' + totalCh + ' فصل. اختار سنتك وكام فصل عايز تخلص، وهنرتب التمارين على كده.</p>',
      '<h2>سنتك الدراسية</h2>',
      '<div class="grid" id="yearGrid">',
      YEARS.map(function (y2) {
        return '<button class="chip' + (y === y2.id ? ' on' : '') + '" data-year="' + y2.id + '">' + y2.name + '</button>';
      }).join(''),
      '</div>',
      '<h2 style="margin-top:18px">عايز تخلص كام فصل؟</h2>',
      '<div class="grid">',
      targets.map(function (k) {
        return '<button class="chip' + (n === k ? ' on' : '') + '" data-levels="' + k + '">' + k + ' فصل<small>' + (k === totalCh ? 'كل المنهج' : 'من ' + totalCh) + '</small></button>';
      }).join(''),
      '</div>',
      capNote,
      '<div class="row" style="margin-top:18px"><button id="startBtn">يلا نبدأ</button></div>',
      '<p class="err" id="errBox" hidden></p>',
      '</div>'
    ].join('');
    Array.prototype.forEach.call(view.querySelectorAll('[data-year]'), function (b) {
      b.addEventListener('click', function () { sset('qh.year', b.getAttribute('data-year')); renderSetup(); });
    });
    Array.prototype.forEach.call(view.querySelectorAll('[data-levels]'), function (b) {
      b.addEventListener('click', function () { sset('qh.levels', Number(b.getAttribute('data-levels'))); renderSetup(); });
    });
    document.getElementById('startBtn').addEventListener('click', function () {
      var err = document.getElementById('errBox');
      if (!sget('qh.year', '')) { err.hidden = false; err.textContent = 'اختار سنتك الأول.'; return; }
      if (!Number(sget('qh.levels', 0))) { err.hidden = false; err.textContent = 'اختار عدد الفصول.'; return; }
      go('#/home');
    });
  }

  function renderHome() {
    var q = sget('qh.q', '');
    var lvl = Number(sget('qh.lvl', 0)) || 0;
    var plan = planEx();
    var base = search(q).filter(function (ex) { return plan.indexOf(ex) !== -1; });
    var results = lvl ? base.filter(function (ex) { return ex.lvl === lvl; }) : base;
    var done = solvedCount(plan);
    var hist = history();
    var histEx = hist.map(function (h) { return window.EXERCISES.filter(function (e) { return e.id === h.id; })[0]; }).filter(Boolean);
    var planLevels = Math.min(Number(sget('qh.levels', 0)) || 42, chapterList().length || 42);
    var planLvls = plan.map(function (e) { return e.lvl; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort(function (a, b) { return a - b; });
    var levelOpts = ['<option value="0">كل الفصول (' + plan.length + ' تمرين)</option>'].concat(
      chapterList().map(function (c) {
        var k = c.n;
        var cnt = plan.filter(function (e) { return e.lvl === k; }).length;
        if (!cnt) return '<option value="' + k + '" disabled>الفصل ' + k + ' — ' + esc(c.title) + ' · تمارينه بتتنزل قريب</option>';
        var mark = FREE_TRIAL ? '' : (chapterOpen(k) ? ' · مفتوح ✓' : ' · ' + PRICE_CHAPTER + 'ج');
        return '<option value="' + k + '"' + (lvl === k ? ' selected' : '') + '>الفصل ' + k + ' — ' + esc(c.title) + ' (' + cnt + ')' + mark + '</option>';
      })).join('');

    view.innerHTML = [
      '<div class="card">',
      '<h1>أهلا ' + esc(user.name.split(' ')[0]) + '</h1>',
      '<p class="muted">' + esc(yearName(sget('qh.year', ''))) + ' · خطة ' + planLevels + ' فصل · خلصت ' + done + ' من ' + plan.length + '</p>',
      '<div style="height:8px;background:var(--muted);border-radius:99px;overflow:hidden;margin:6px 0 12px"><div style="height:100%;width:' + (plan.length ? Math.round(done * 100 / plan.length) : 0) + '%;background:var(--teal)"></div></div>',
      '<label for="q">وصف التمرين</label>',
      '<input id="q" placeholder="مثال: عايز أكرر 10 مرات / شرط لو الدرجة أكبر من 50" value="' + esc(q) + '">',
      '<label for="lvlSel">الفصل</label>',
      '<select id="lvlSel">' + levelOpts + '</select>',
      '<div class="row" style="margin-top:10px"><button id="searchBtn">دوّر</button><button id="clearBtn" class="ghost">مسح</button><button id="planBtn" class="ghost">تغيير الخطة</button></div>',
      '</div>',
      '<div class="card" style="padding:10px"><button id="waHomeBtn" class="teal" style="width:100%">كلّم المعلم على واتساب</button></div>',
      histEx.length ? '<div class="card"><h2>آخر تمارين فتحتها</h2><div class="grid">' +
        histEx.map(function (ex) { return '<button class="chip" data-ex="' + ex.id + '">' + esc(ex.title) + '<small>الفصل ' + ex.lvl + '</small></button>'; }).join('') +
        '</div></div>' : '',
      '<div class="card">',
      '<h2>' + (results.length ? results.length + ' تمرين' : 'مفيش نتيجة') + '</h2>',
      results.length ? results.map(function (ex) {
        var ok = sget('qh.solved.' + ex.id, false);
        return '<button class="ex" data-ex="' + ex.id + '" style="width:100%;text-align:start">' +
          '<p class="ex-t">' + esc(ex.title) + (ok ? ' <span class="badge">خلصته ✓</span>' : '') + '</p>' +
          '<p class="ex-m">الفصل ' + ex.lvl + ' · ' + esc(ex.tags.slice(0, 3).join(' · ')) + '</p></button>';
      }).join('') : '<p class="muted">مفيش تمرين بالكلمة دي في خطتك. جرّب كلمة تانية زي: تكرار، شرط، قائمة، دالة، أو غيّر الخطة.</p>',
      '</div>',
      (sget('qh.year', '') === 'bac' && VARIANT === 'paid' && window.QH_Q) ? window.QH_Q.card() : '',
      hasFinanceYear(sget('qh.year', '')) ? financeCard() : '',
      (FREE_TRIAL || isPaid() || VARIANT === 'paid') ? '' : '<div class="lock"><h3>شرح سطر بسطر: الفصل بـ' + PRICE_CHAPTER + 'ج</h3><p class="muted">التجربة المجانية فيها كل الفصول بس ' + FREE_DAILY_LIMIT + ' تمارين في اليوم ومن غير شرح سطر بسطر. الفصل المفتوح بـ' + PRICE_CHAPTER + 'ج بيديك شرح كل سطر وبدون حد يومي في تمارين الفصل ده، والباقة الكاملة كل الفصول بـ' + PRICE_BUNDLE + 'ج.</p><div class="row"><button id="buyBtn" class="teal">افتح فصل بـ' + PRICE_CHAPTER + 'ج</button><button id="bundleBtn" class="ghost">الباقة ' + PRICE_BUNDLE + 'ج</button></div></div>',
      '<div class="card"><h2>بياناتك</h2><p class="muted">' + esc(user.name) + ' · ' + esc(user.phone) + ' · ' + esc(user.email) + '</p>' +
      '<div class="row"><button class="ghost" id="editBtn">تعديل</button><button class="ghost" id="sendBtn">ابعت بياناتي للمعلم</button></div></div>'
    ].join('');

    var qi = document.getElementById('q');
    var waHome = document.getElementById('waHomeBtn');
    if (waHome) waHome.addEventListener('click', function () {
      var lv = Number((document.getElementById('lvlSel') || {}).value) || 0;
      var what = lv ? ('أكواد فصل ' + lv) : 'أكواد الفصول';
      var who = user ? ('\nالاسم: ' + user.name + '\nالتليفون: ' + user.phone) : '';
      openWa('https://wa.me/' + TEACHER_PHONE + '?text=' + encodeURIComponent('عايز ' + what + ' في تطبيق كيريو' + who));
    });
    document.getElementById('searchBtn').addEventListener('click', function () { sset('qh.q', qi.value); route(); });
    qi.addEventListener('keydown', function (e) { if (e.key === 'Enter') { sset('qh.q', qi.value); route(); } });
    document.getElementById('lvlSel').addEventListener('change', function (e) { sset('qh.lvl', Number(e.target.value)); route(); });
    document.getElementById('clearBtn').addEventListener('click', function () { sset('qh.q', ''); sset('qh.lvl', 0); route(); });
    document.getElementById('planBtn').addEventListener('click', function () { go('#/setup'); });
    var buy = document.getElementById('buyBtn');
    if (buy) buy.addEventListener('click', function () { go('#/activate'); });
    var bundleBtn = document.getElementById('bundleBtn');
    if (bundleBtn) bundleBtn.addEventListener('click', function () { go('#/activate-all'); });
    document.getElementById('editBtn').addEventListener('click', function () { go('#/register'); });
    document.getElementById('sendBtn').addEventListener('click', function () {
      var txt = 'بيانات طالب جديد\nالاسم: ' + user.name + '\nالتليفون: ' + user.phone + '\nالجيميل: ' + user.email + '\nالسنة: ' + yearName(sget('qh.year', '')) + '\nخطة: ' + planLevels + ' فصل';
      window.open('https://wa.me/' + TEACHER_PHONE + '?text=' + encodeURIComponent(txt), '_blank');
    });
    Array.prototype.forEach.call(view.querySelectorAll('[data-ex]'), function (b) {
      b.addEventListener('click', function () { go('#/ex/' + b.getAttribute('data-ex')); });
    });
    var fin = document.getElementById('finBtn');
    if (fin) fin.addEventListener('click', function () { go('#/finance'); });
    var qb = document.getElementById('qBtn'); if (qb) qb.addEventListener('click', function () { go('#/q'); });
  }

  function hasFinanceYear(y) { return y === 'bac' || y === 'g11'; }
  function finDone() { return sget('qh.fin', {}); }

  function financeCard() {
    var lessons = window.FINANCE || [];
    var done = finDone();
    var n = Object.keys(done).length;
    return '<div class="card"><h2>الثقافة المالية</h2>' +
      '<p class="muted">' + lessons.length + ' درس قصير و' + lessons.reduce(function (a, l) { return a + l.quiz.length; }, 0) + ' سؤال تدريب. خلصت ' + n + ' من ' + lessons.length + ' دروس.</p>' +
      '<button id="finBtn" class="teal">افتح دروس الثقافة المالية</button></div>';
  }

  function renderFinance() {
    var lessons = window.FINANCE || [];
    var done = finDone();
    view.innerHTML = [
      '<div class="card">',
      '<h1>الثقافة المالية</h1>',
      '<p class="muted">دروس قصيرة بالعربي المصري، وبعد كل درس أسئلة تدريب. جاوب وشوف التصحيح والسبب.</p>',
      '<p class="muted">خلصت ' + Object.keys(done).length + ' من ' + lessons.length + ' دروس.</p>',
      '</div>',
      lessons.map(function (l, idx) {
        var d = done[l.id];
        return '<div class="card" id="les-' + l.id + '">' +
          '<h2>' + (idx + 1) + '. ' + esc(l.title) + (d ? ' <span class="badge">خلصته ✓</span>' : '') + '</h2>' +
          '<ul style="padding-inline-start:20px;margin:0 0 10px">' + l.points.map(function (p) { return '<li style="margin-bottom:6px">' + esc(p) + '</li>'; }).join('') + '</ul>' +
          l.quiz.map(function (q, qi) {
            return '<div class="quiz" data-lesson="' + l.id + '" data-q="' + qi + '" style="margin-top:12px;border-top:1px solid var(--hair);padding-top:10px">' +
              '<p style="font-weight:600;margin:0 0 8px">' + esc(q.q) + '</p>' +
              q.o.map(function (opt, oi) {
                return '<button class="opt" data-lesson="' + l.id + '" data-q="' + qi + '" data-o="' + oi + '" style="width:100%;text-align:start;margin-bottom:6px;background:#fff;color:var(--ink);border:1px solid var(--hair)">' + esc(opt) + '</button>';
              }).join('') +
              '<p class="why" id="why-' + l.id + '-' + qi + '" hidden style="font-size:13px;margin:6px 0 0"></p>' +
              '</div>';
          }).join('') +
          '</div>';
      }).join(''),
      '<div class="row"><button class="ghost" id="finBack">رجوع</button></div>'
    ].join('');

    var fb = document.getElementById('finBack');
    if (fb) fb.addEventListener('click', function () { go('#/home'); });
    Array.prototype.forEach.call(view.querySelectorAll('.opt'), function (b) {
      b.addEventListener('click', function () {
        var lid = b.getAttribute('data-lesson'), qi = b.getAttribute('data-q'), oi = Number(b.getAttribute('data-o'));
        var les = lessons.filter(function (x) { return x.id === lid; })[0];
        var q = les.quiz[Number(qi)];
        var box = document.getElementById('why-' + lid + '-' + qi);
        var group = view.querySelectorAll('.opt[data-lesson="' + lid + '"][data-q="' + qi + '"]');
        Array.prototype.forEach.call(group, function (g) {
          g.disabled = true;
          var go2 = Number(g.getAttribute('data-o'));
          if (go2 === q.a) { g.style.borderColor = 'var(--teal)'; g.style.background = 'var(--teal-wash)'; }
          else if (go2 === oi) { g.style.borderColor = 'var(--red)'; g.style.color = 'var(--red)'; }
        });
        box.hidden = false;
        box.textContent = (oi === q.a ? 'صح. ' : 'غلط. الإجابة الصح: ' + q.o[q.a] + '. ') + q.why;
        box.style.color = oi === q.a ? '#3f6d60' : 'var(--red)';
        var cur = finDone();
        if (!cur[lid]) { cur[lid] = true; sset('qh.fin', cur); }
      });
    });
  }

  function renderExercise(id) {
    var ex = window.EXERCISES.filter(function (e) { return e.id === id; })[0];
    if (!ex) { view.innerHTML = '<div class="card"><h1>التمرين مش موجود</h1><p class="muted">ارجع للرئيسية واختار تمرين تاني.</p><button onclick="location.hash=\'#/home\'">الرئيسية</button></div>'; return; }
    var lockedLevel = false;
    var outOfQuota = (FREE_TRIAL || !chapterOpen(ex.lvl)) && usageToday() >= FREE_DAILY_LIMIT;
    var solved = sget('qh.solved.' + id, false);

    view.innerHTML = [
      '<div class="card">',
      '<div class="steps"><span class="on">التلميح</span><span>الحل</span><span>الشرح</span></div>',
      '<h1>' + esc(ex.title) + '</h1>',
      '<p class="muted">الفصل ' + ex.lvl + ' — ' + esc(levelName(ex.lvl)) + '</p>',
      '<div class="hintbox"><strong>تلميح:</strong> ' + esc(ex.hint) + '</div>',
      '<div id="stage"></div>',
      '</div>',
      '<div class="row"><button class="ghost" onclick="location.hash=\'#/home\'">رجوع</button></div>'
    ].join('');

    var stage = document.getElementById('stage');

    if (lockedLevel) {
      stage.innerHTML = '<div class="lock"><h3>الفصل ده بـ' + PRICE_CHAPTER + 'ج</h3><p class="muted">افتح الفصل بـ' + PRICE_CHAPTER + 'ج وشوف شرح كل سطر، أو الباقة الكاملة بـ' + PRICE_BUNDLE + 'ج.</p><button class="teal" id="goAct">افتح الفصل</button></div>';
      document.getElementById('goAct').addEventListener('click', function () { location.href = PAID_URL; });
      return;
    }
    if (outOfQuota && !solved) {
      if (FREE_TRIAL) {
        stage.innerHTML = '<div class="lock"><h3>خلصت الـ' + FREE_DAILY_LIMIT + ' تمارين بتاعة النهاردة</h3><p class="muted">ارجع بكرة تكمل من غير حد. تمارين النهاردة خلصت خلاص.</p></div>';
        return;
      }
      stage.innerHTML = '<div class="lock"><h3>خلصت الـ' + FREE_DAILY_LIMIT + ' تمارين بتاعة النهاردة</h3><p class="muted">التجربة المجانية بتفتح ' + FREE_DAILY_LIMIT + ' تمارين في اليوم. الفصل المفتوح بـ' + PRICE_CHAPTER + 'ج تمارينه بدون حد يومي.</p><div class="row"><button class="teal" id="goAct2">افتح الفصل ده بـ' + PRICE_CHAPTER + 'ج</button><button class="ghost" id="goAct2b">الباقة ' + PRICE_BUNDLE + 'ج</button></div></div>';
      document.getElementById('goAct2').addEventListener('click', function () { sset('qh.actCh', ex.lvl); go('#/activate'); });
      document.getElementById('goAct2b').addEventListener('click', function () { go('#/activate-all'); });
      return;
    }

    stage.innerHTML = '<div class="row" style="margin-top:14px"><button id="showSol">شوف الحل</button></div><div id="solBox"></div>';
    document.getElementById('showSol').addEventListener('click', function () {
      if (!solved) { if (FREE_TRIAL || !chapterOpen(ex.lvl)) bumpUsage(); sset('qh.solved.' + id, true); addHistory(id); }
      topStatus();
      var sol = '<h2 style="margin-top:18px">الحل</h2><pre>' + esc(ex.code) + '</pre>';
      if (chapterOpen(ex.lvl) && !FREE_TRIAL) {
        sol += '<h2>شرح سطر بسطر</h2><ol class="explain">' + ex.explain.map(function (p) {
          return '<li><code>' + esc(p[0]) + '</code><br>' + esc(p[1]) + '</li>';
        }).join('') + '</ol>';
      } else if (FREE_TRIAL) {
        sol += '<p class="muted">شرح سطر بسطر موجود في نسخة Programmer Moza 2027 المدفوعة.</p>';
      } else {
        sol += '<div class="lock"><h3>شرح سطر بسطر للفصل ده بـ' + PRICE_CHAPTER + 'ج</h3><p class="muted">الفصل اللي تفتحه بيفتح شرح كل سطر فيه، وبدون حد يومي في تمارينه. أو افتح كل الفصول مرة واحدة بالباقة ' + PRICE_BUNDLE + 'ج.</p><div class="row"><button class="teal" id="goAct3">فعّل الفصل ده</button><button class="ghost" id="goAct3b">الباقة ' + PRICE_BUNDLE + 'ج</button></div></div>';
      }
      if (ex.preview) {
        sol += '<h2>شكل الصفحة</h2><iframe id="pv" sandbox style="width:100%;height:240px;border:1px solid #e3d9d2;border-radius:12px;background:#fff"></iframe>';
      }
      sol += '<div class="row" style="margin-top:14px"><button class="ghost" id="copyBtn">انسخ الكود</button></div>';
      document.getElementById('solBox').innerHTML = sol;
      var pv = document.getElementById('pv');
      if (pv) pv.srcdoc = ex.code;
      document.getElementById('showSol').disabled = true;
      var g = document.getElementById('goAct3');
      if (g) g.addEventListener('click', function () { sset('qh.actCh', ex.lvl); go('#/activate'); });
      var g2 = document.getElementById('goAct3b');
      if (g2) g2.addEventListener('click', function () { go('#/activate-all'); });
      document.getElementById('copyBtn').addEventListener('click', function () {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(ex.code); toast('اتنسخ'); }
          else toast('انسخه بإيدك من الكود فوق');
        } catch (e) { toast('انسخه بإيدك من الكود فوق'); }
      });
    });
  }

  function actOptions(allMode, sel) {
    return chapterList().map(function (c) {
      return '<option value="' + c.n + '"' + (!allMode && sel === c.n ? ' selected' : '') + '>الفصل ' + c.n + ' — ' + esc(c.title) + ' — ' + PRICE_CHAPTER + 'ج</option>';
    }).join('') + '<option value="all"' + (allMode ? ' selected' : '') + '>الباقة الكاملة — كل الفصول — ' + PRICE_BUNDLE + 'ج</option>';
  }
  function openSummary() {
    var parts = [];
    if (hasBundle()) parts.push('الباقة الكاملة');
    Object.keys(unlocked.chapters).sort(function (a, b) { return a - b; }).forEach(function (n) {
      var rec = unlocked.chapters[n] || {};
      var d = rec.at ? new Date(rec.at) : null;
      parts.push('الفصل ' + String(n).split('-').pop() + (d ? ' (' + d.toLocaleDateString('ar-EG') + ')' : ''));
    });
    return parts.join(' · ');
  }
  function renderActivate(allMode) {
    var list = chapterList();
    var savedCh = Number(sget('qh.actCh', 0)) || 0;
    var sel = savedCh || (list.length ? list[0].n : 0);
    var pickAll = allMode || !savedCh;
    var open = openSummary();
    view.innerHTML = [
      '<div class="card">',
      '<h1>تفعيل: الفصل بـ' + PRICE_CHAPTER + 'ج أو الباقة بـ' + PRICE_BUNDLE + 'ج</h1>',
      '<p class="muted">اختار اللي عايزه، حوّل المبلغ للمعلم على فودافون كاش، وابعتله واتساب. وهو هيبعتلك الكود.</p>',
      '<label for="actSel">هتفتح إيه؟</label>',
      '<select id="actSel">' + actOptions(pickAll, sel) + '</select>',
      '<div class="row" style="margin:10px 0 4px"><button class="teal" id="waBtn" style="width:100%">كلّم المعلم على واتساب</button></div>',
      '<label for="code">الكود</label><input id="code" placeholder="Q1-XXXX-XXXX" style="direction:ltr;text-align:left">',
      '<p class="muted" style="margin-top:-4px">بعد ما تحوّل، هيوصلك الكود على واتساب — اكتبه هنا، الحروف الكبيرة والصغيرة زي بعض. الكود بيشتغل مرة واحدة بس.</p>',
      '<div class="row" style="margin-top:14px"><button id="actBtn">تفعيل</button></div>',
      '<p class="err" id="errBox" hidden></p>',
      open ? '<p class="muted">المفتوح عندك: ' + esc(open) + '</p>' : '',
      '</div>'
    ].join('');
    document.getElementById('actSel').addEventListener('change', function (e) {
      var v = e.target.value;
      if (v !== 'all') sset('qh.actCh', Number(v));
    });
    document.getElementById('waBtn').addEventListener('click', function () {
      var v = document.getElementById('actSel').value;
      var who = user ? (user.name + '\nالتليفون: ' + user.phone) : '';
      var txt;
      if (v === 'all') {
        txt = 'عايز أكواد كل الفصول في تطبيق كيريو (الباقة الكاملة بـ' + PRICE_BUNDLE + 'ج)\nالاسم: ' + who + '\nهحوّل ' + PRICE_BUNDLE + 'ج على فودافون كاش.';
      } else {
        var c = chapterList().filter(function (x) { return String(x.n) === String(v); })[0];
        txt = 'عايز أكواد فصل ' + v + ' في تطبيق كيريو' + (c ? ' (' + c.title + ')' : '') + '\nالاسم: ' + who + '\nهحوّل ' + PRICE_CHAPTER + 'ج على فودافون كاش.';
      }
      openWa('https://wa.me/' + TEACHER_PHONE + '?text=' + encodeURIComponent(txt));
    });
    document.getElementById('actBtn').addEventListener('click', function () {
      var val = document.getElementById('code').value;
      var err = document.getElementById('errBox');
      var phone = user ? user.phone : '';
      var btn = this;
      if (!digits(phone)) { err.hidden = false; err.textContent = 'سجّل رقم تليفونك الأول.'; return; }
      if (!normCode(val)) { err.hidden = false; err.textContent = 'اكتب الكود اللي وصلك على واتساب.'; return; }
      err.hidden = true;
      btn.disabled = true;
      btn.textContent = 'بيتأكد...';
      var selVal = document.getElementById('actSel').value;
      var itemKey = selVal === 'all' ? 'all' : ('ch' + curYear() + '-' + selVal);
      function stopBtn() { btn.disabled = false; btn.textContent = 'تفعيل'; }
      function applyOk(d) {
        stopBtn();
        if (d.kind === 'master' || d.kind === 'bundle') {
          unlocked.bundle = { code: normCode(val), at: Date.now(), master: d.kind === 'master' };
          saveUnlocked(); topStatus();
          toast(d.kind === 'master' ? 'التطبيق اتفعّل بالكامل ✓' : 'الباقة اتفعّلت ✓');
          go('#/home');
          return;
        }
        if (d.kind === 'chapter') {
          unlocked.chapters[(d.year || curYear()) + '-' + d.chapter] = { code: normCode(val), at: Date.now() };
          saveUnlocked(); topStatus();
          toast('الفصل ' + d.chapter + ' اتفعّل ✓');
          go('#/home');
          return;
        }
        err.hidden = false;
        err.textContent = 'الكود مش صح.';
      }
      function fail(d) {
        stopBtn();
        err.hidden = false;
        err.textContent = (d && d.reason === 'code_used')
          ? 'الكود ده اتستخدم قبل كده. كل كود بيشتغل مرة واحدة بس — لو انت اللي استخدمته ومحتاج تفعّل تاني، كلّم المعلم وهو هيبعتلك كود جديد.'
          : 'الكود مش صح. اتأكد إنه متبعت على نفس رقم التليفون اللي سجلت بيه، وإنك مختار من القايمة اللي الكود بيفتحه: الفصل اللي عايزه أو «الباقة الكاملة».';
      }
      function ask(any) {
        verifyCode(phone, val, any ? '' : itemKey, function (e, d) {
          if (e) {
            stopBtn();
            err.hidden = false;
            err.textContent = 'مش قادرين نتأكد من الكود دلوقتي. اتأكد إن فيه نت وجرّب تاني.';
            return;
          }
          if (d && d.ok) { applyOk(d); return; }
          if (!any && d && d.reason === 'wrong_code') { ask(true); return; }
          fail(d);
        });
      }
      ask(false);
    });
  }

  window.QH_API = { esc: esc, sget: sget, sset: sset, go: go };
  window.addEventListener('hashchange', route);
  window.__route = route;
  route();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
