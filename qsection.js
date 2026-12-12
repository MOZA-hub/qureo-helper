/* قسم الأسئلة (بكالوريا): JavaScript / Python / الثقافة المالية */
(function () {
  'use strict';
  var B = window.QBANK;
  if (!B) return;
  var API = { go: function (h) { return window.QH_API.go(h); } };
  function esc(s) { return window.QH_API.esc(s); }
  function sget(k, d) { return window.QH_API.sget(k, d); }
  function sset(k, v) { return window.QH_API.sset(k, v); }
  var LVLCLS = { 'سهل': '#3f6d60', 'متوسط': '#9a6a1f', 'صعب': '#ed313e' };

  function sec(id) { return B.sections.filter(function (s) { return s.id === id; })[0]; }
  function done() { return sget('qh.q.done', {}); }
  function markDone(k) { var d = done(); if (!d[k]) { d[k] = 1; sset('qh.q.done', d); } }
  function readyCount(s, i) { var e = B.explain[s.id + '-' + (i + 1)]; return e ? e.length : 0; }
  function examKey(s, i) { return s.exam === 'lang' ? s.id : s.id + '-' + (i + 1); }
  function examList(s, i) { return B.exam[examKey(s, i)] || []; }
  function hash(str) { var h = 0; for (var i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); }
  function lvlTag(l) { return '<span class="badge" style="color:' + (LVLCLS[l] || 'inherit') + '">' + esc(l) + '</span>'; }
  function crumbs(parts) { return '<p class="muted" style="margin:0 0 8px">' + parts.join(' ‹ ') + '</p>'; }
  function back(h, label) { return '<div class="row"><button class="ghost" data-go="' + h + '">' + (label || 'رجوع') + '</button></div>'; }
  function wire(view) {
    Array.prototype.forEach.call(view.querySelectorAll('[data-go]'), function (b) {
      b.addEventListener('click', function () { API.go(b.getAttribute('data-go')); });
    });
  }
  function bar(n, t) { return '<div style="height:8px;background:var(--muted);border-radius:99px;overflow:hidden;margin:6px 0 12px"><div style="height:100%;width:' + (t ? Math.round(n * 100 / t) : 0) + '%;background:var(--teal)"></div></div>'; }

  function card() {
    var s = B.sections.map(function (x) { return x.title; }).join(' · ');
    return '<div class="card"><h2>أسئلة البكالوريا</h2><p class="muted">' + esc(s) + '. أسئلة شرح وأسئلة اختبار بمستويات (سهل، متوسط، صعب).</p><button id="qBtn" class="teal">افتح قسم الأسئلة</button></div>';
  }

  function renderMain(view) {
    var d = done();
    view.innerHTML = '<div class="card"><h1>أسئلة البكالوريا</h1><p class="muted">اختار القسم. كل سؤال ليه مستوى: سهل أو متوسط أو صعب.</p></div>' +
      B.sections.map(function (s) {
        var total = s.subs.length, ex = s.exam === 'lang' ? s.examCount + ' سؤال اختبار للغة' : s.examCount + ' سؤال اختبار لكل وحدة';
        var unit = s.exam === 'lang' ? 'قسم صغير' : 'وحدة';
        var ready = 0; s.subs.forEach(function (n, i) { if (readyCount(s, i)) ready++; });
        return '<div class="card"><h2>' + esc(s.title) + '</h2><p class="muted">' + total + ' ' + unit + ' · ' + s.perSub + (s.exam === 'lang' ? ' أسئلة شرح لكل قسم' : ' سؤال شرح لكل وحدة') + ' · ' + ex + '</p>' +
          '<p class="muted">جاهز دلوقتي: ' + ready + ' من ' + total + '</p><button data-go="#/q/' + s.id + '">افتح ' + esc(s.title) + '</button></div>';
      }).join('') + back('#/home', 'الرئيسية');
    wire(view);
  }

  function renderSection(view, s) {
    var d = done();
    var unit = s.exam === 'lang' ? 'قسم' : 'وحدة';
    var list = s.subs.map(function (name, i) {
      var r = readyCount(s, i), isDone = d[s.id + '-' + (i + 1)];
      return '<button class="chip" style="width:100%;margin-bottom:8px" data-go="#/q/' + s.id + '/' + (i + 1) + '">' + (i + 1) + '. ' + esc(name) +
        '<small>' + (r ? (isDone ? 'خلصته ✓ · ' : '') + 'جاهز' : 'قريبًا') + '</small></button>';
    }).join('');
    var examBtn = s.exam === 'lang' ? '<div class="card"><h2>اختبار ' + esc(s.title) + '</h2><p class="muted">' + s.examCount + ' سؤال اختبار بمستويات.</p>' +
      (examList(s, 0).length ? '<button data-go="#/q/' + s.id + '/exam">ابدأ الاختبار</button>' : '<p class="muted">الأسئلة قريبًا.</p>') + '</div>' : '';
    view.innerHTML = '<div class="card">' + crumbs(['<a href="#/q">الأسئلة</a>', esc(s.title)]) + '<h1>' + esc(s.title) + '</h1><p class="muted">' + s.subs.length + ' ' + unit + '. اختار واحد.</p></div>' + examBtn + '<div class="card">' + list + '</div>' + back('#/q');
    wire(view);
  }

  function renderSub(view, s, idx) {
    var name = s.subs[idx - 1];
    if (!name) return renderSection(view, s);
    var ex = B.explain[s.id + '-' + idx] || [], key = s.id + '-' + idx;
    var title = '<div class="card">' + crumbs(['<a href="#/q">الأسئلة</a>', '<a href="#/q/' + s.id + '">' + esc(s.title) + '</a>', idx + '']) + '<h1>' + idx + '. ' + esc(name) + '</h1>';
    if (!ex.length) { view.innerHTML = title + '<p class="muted">أسئلة القسم ده قريبًا.</p></div>' + back('#/q/' + s.id); wire(view); return; }
    var exm = s.exam === 'unit' ? examList(s, idx - 1) : [];
    view.innerHTML = title + '<p class="muted">' + ex.length + ' سؤال شرح' + (exm.length ? ' و' + exm.length + ' سؤال اختبار' : '') + '</p></div>' +
      ex.map(function (q, i) {
        return '<div class="card"><p style="margin:0 0 6px"><b>س' + (i + 1) + '.</b> ' + lvlTag(q.l) + '</p><p style="font-weight:600;margin:0 0 10px">' + esc(q.q) + '</p>' +
          '<div class="row"><button class="ghost" data-hint="' + i + '">تلميح</button><button data-ans="' + i + '">الإجابة والشرح</button></div>' +
          '<div id="h' + i + '" class="hintbox" hidden>' + esc(q.hint) + '</div>' +
          '<div id="a' + i + '" hidden style="margin-top:12px"><p style="margin:0 0 6px"><b>الإجابة:</b> ' + esc(q.a) + '</p>' +
          (q.code ? '<pre dir="ltr" style="background:#fff;border:1px solid var(--hair);border-radius:10px;padding:12px;overflow:auto;margin:8px 0;font-family:var(--mono);font-size:13px">' + esc(q.code) + '</pre>' : '') +
          '<p class="muted" style="font-size:14px;margin:6px 0 0">' + esc(q.why) + '</p></div></div>';
      }).join('') +
      (exm.length ? '<div class="card"><h2>اختبار الوحدة</h2><p class="muted">' + exm.length + ' سؤال بمستويات.</p><button data-go="#/q/' + s.id + '/' + idx + '/exam">ابدأ اختبار الوحدة</button></div>' : '') +
      '<div class="row">' + (idx > 1 ? '<button class="ghost" data-go="#/q/' + s.id + '/' + (idx - 1) + '">السابق</button>' : '') + (idx < s.subs.length ? '<button class="ghost" data-go="#/q/' + s.id + '/' + (idx + 1) + '">التالي</button>' : '') + '</div>' + back('#/q/' + s.id, 'القائمة');
    wire(view);
    Array.prototype.forEach.call(view.querySelectorAll('[data-hint]'), function (b) { b.addEventListener('click', function () { document.getElementById('h' + b.getAttribute('data-hint')).hidden = false; }); });
    Array.prototype.forEach.call(view.querySelectorAll('[data-ans]'), function (b) { b.addEventListener('click', function () { document.getElementById('a' + b.getAttribute('data-ans')).hidden = false; markDone(key); }); });
  }

  function renderExam(view, s, idx) {
    var qs = examList(s, idx ? idx - 1 : 0), back1 = idx ? '#/q/' + s.id + '/' + idx : '#/q/' + s.id;
    if (!qs.length) { view.innerHTML = '<div class="card"><p class="muted">الأسئلة قريبًا.</p></div>' + back(back1); wire(view); return; }
    var filt = sget('qh.q.lvl', 'الكل');
    var shown = qs.map(function (q, i) { return { q: q, i: i }; }).filter(function (x) { return filt === 'الكل' || x.q.l === filt; });
    var tabs = ['الكل', 'سهل', 'متوسط', 'صعب'].map(function (l) { return '<button class="chip' + (l === filt ? ' on' : '') + '" data-f="' + l + '" style="min-height:40px;padding:8px 14px">' + l + '</button>'; }).join(' ');
    view.innerHTML = '<div class="card">' + crumbs(['<a href="#/q">الأسئلة</a>', '<a href="#/q/' + s.id + '">' + esc(s.title) + '</a>', 'اختبار']) + '<h1>اختبار' + (idx ? ' ' + esc(s.subs[idx - 1]) : ' ' + esc(s.title)) + '</h1>' +
      '<p class="muted">' + qs.length + ' سؤال. اختار إجابة وشوف الشرح فورًا.</p><div class="row" style="margin-top:8px">' + tabs + '</div><p id="score" class="ok" style="margin-top:10px">الإجابات الصح: 0 من 0</p></div>' +
      shown.map(function (x, n) {
        var q = x.q, order = [0, 1, 2, 3], sh = hash(q.q) % 4;
        order = order.map(function (_, k) { return (k + sh) % 4; });
        return '<div class="card"><p style="margin:0 0 6px"><b>س' + (x.i + 1) + '.</b> ' + lvlTag(q.l) + '</p><p style="font-weight:600;margin:0 0 8px">' + esc(q.q) + '</p>' +
          order.map(function (oi) { return '<button class="opt" data-q="' + n + '" data-o="' + oi + '" dir="auto" style="unicode-bidi:plaintext;width:100%;text-align:start;margin-bottom:6px;background:#fff;color:var(--ink);border:1px solid var(--hair)">' + esc(q.o[oi]) + '</button>'; }).join('') +
          '<p id="w' + n + '" hidden style="font-size:13px;margin:6px 0 0"></p></div>';
      }).join('') + back(back1);
    wire(view);
    var ok = 0, tot = 0;
    Array.prototype.forEach.call(view.querySelectorAll('[data-f]'), function (b) { b.addEventListener('click', function () { sset('qh.q.lvl', b.getAttribute('data-f')); renderExam(view, s, idx); }); });
    Array.prototype.forEach.call(view.querySelectorAll('.opt'), function (b) {
      b.addEventListener('click', function () {
        var n = Number(b.getAttribute('data-q')), oi = Number(b.getAttribute('data-o')), q = shown[n].q;
        Array.prototype.forEach.call(view.querySelectorAll('.opt[data-q="' + n + '"]'), function (g) {
          g.disabled = true; var o2 = Number(g.getAttribute('data-o'));
          if (o2 === q.a) { g.style.borderColor = 'var(--teal)'; g.style.background = 'var(--teal-wash)'; } else if (o2 === oi) { g.style.borderColor = 'var(--red)'; g.style.color = 'var(--red)'; }
        });
        var w = document.getElementById('w' + n); w.hidden = false; w.style.color = oi === q.a ? '#3f6d60' : 'var(--red)';
        w.textContent = (oi === q.a ? 'صح. ' : 'غلط. الإجابة الصح: ' + q.o[q.a] + '. ') + q.why;
        tot++; if (oi === q.a) ok++;
        document.getElementById('score').textContent = 'الإجابات الصح: ' + ok + ' من ' + tot;
        if (tot === shown.length) markDone(idx ? s.id + '-' + idx + '-exam' : s.id + '-exam');
      });
    });
  }

  function render(h, view) {
    var p = h.replace(/^#\/q\/?/, '').split('/').filter(Boolean);
    if (!p.length) return renderMain(view);
    var s = sec(p[0]); if (!s) return renderMain(view);
    if (p.length === 1) return renderSection(view, s);
    if (p[1] === 'exam') return renderExam(view, s, 0);
    var idx = Number(p[1]);
    if (p[2] === 'exam') return renderExam(view, s, idx);
    return renderSub(view, s, idx);
  }
  window.QH_Q = { card: card, render: render };
})();
