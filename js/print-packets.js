/* Printable case packets, built in the browser from the same text students read on the site:
   the case page (cases/<slug>.html), js/case-prep-data.js and js/quick-arguments.js.
   The planning site's tools/build-case-packets.py makes the same packet as a PDF; its layout is
   css/print-packet.css (generated there). Keep the two builders saying the same thing.

   print.html?cases=tinker,riley&parts=reading,sort,cards&level=full|quick&flow=1 */
(function () {
  var CASES = [
    ['tinker', 'Tinker'], ['tlo', 'T.L.O.'], ['riley', 'Riley'], ['mahanoy', 'Mahanoy'], ['morse', 'Morse'],
    ['kennedy', 'Kennedy'], ['jacobson', 'Jacobson'], ['arizona', 'Arizona'], ['fishing-rights', 'Fishing Rights']
  ];
  var PARTS = [['reading', 'Case Reading'], ['sort', 'Sort and Weigh'], ['cards', 'Source Cards']];
  window.PRINT_PACKET_CASES = CASES;
  window.PRINT_PACKET_PARTS = PARTS;
  if (!document.getElementById('packets')) return;   // the teacher page only needs the lists above

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function text(html) { var d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); }
  function lines(n, starter) {
    var out = starter ? '<div class="st">' + starter + '</div>' : '';
    var k = starter ? n - 1 : n, rows = '';
    for (var i = 0; i < k; i++) rows += '<div></div>';
    return out + '<div class="rl">' + rows + '</div>';
  }
  var CB = '<span class="cb"><i></i></span>';
  function header(tag) {
    return '<div class="hdr"><span class="l"><span class="mk"><i></i><i></i></span><b>SCOTUS Debate Project</b><span class="tg">' + esc(tag) +
      '</span></span><span class="nf">Name<i></i></span><span class="nf p">Period<i></i></span></div>';
  }
  function blocks(section, cls) {
    return Array.prototype.map.call(section.querySelectorAll('.content-block.' + cls + ', .two-sides-summary.' + cls), function (el) { return el.innerHTML; });
  }
  function cleanReading(h) {
    h = h.replace(/<div class="vocab-item">\s*([\s\S]*?)\s*<\/div>/g, '<p class="v">$1</p>');
    h = h.replace(/<\/?div[^>]*>/g, '').replace(/\s+class="[^"]*"/g, '').replace(/<!--[\s\S]*?-->/g, '');
    return h.replace(/<h3>Vocabulary<\/h3>/, '<h3 class="vb">Vocabulary</h3>');
  }

  function packet(slug, doc, o) {
    var quick = o.level === 'quick', cls = quick ? 'quick' : 'standard';
    var prep = CASE_PREP_DATA[slug], title = prep.shortTitle;
    var year = (doc.querySelector('.case-year') || {}).textContent || '';
    var bg = doc.getElementById('background'), act = doc.getElementById('activity');
    var names = Array.prototype.filter.call(act.querySelectorAll('option'), function (x) { return /^Helps /.test(x.textContent); })
      .slice(0, 2).map(function (x) { return x.textContent.replace(/^Helps /, ''); });
    var pn = names[0], rn = names[1], html = '', first = true;
    function head() { var h = first ? header(title + ' ' + year.trim()) : ''; first = false; return h; }

    if (o.parts.reading) {
      var rb = blocks(bg, cls), sides = document.createElement('div');
      sides.innerHTML = blocks(act, cls)[0] || '';
      var ps = Array.prototype.map.call(sides.querySelectorAll('p'), function (p) { return esc(p.textContent.replace(/\s+/g, ' ').trim()); });
      var t = prep.tests, tk = quick ? 'textQuick' : 'text';
      html += '<div class="part">' + head() + '<h1>Case Reading: ' + esc(title) + '</h1><div class="rd read' + (o.flow ? ' flow' : '') + '">' +
        cleanReading(rb[rb.length - 1]) + '<h3>The Two Sides</h3><div class="two">' +
        '<div><h4>' + esc(pn) + ' (Petitioner)</h4><p>' + ps[0] + '</p><p><b>The rule ' + esc(pn) + ' wants:</b> ' + esc(t.petitioner[tk]) + '</p></div>' +
        '<div><h4>' + esc(rn) + ' (Respondent)</h4><p>' + ps[1] + '</p><p><b>The rule ' + esc(rn) + ' wants:</b> ' + esc(t.respondent[tk]) + '</p></div></div></div></div>';
    }

    if (o.parts.sort) {
      var rows = Array.prototype.map.call(act.querySelectorAll('tr[data-correct-answer]'), function (tr) {
        var td = tr.querySelector('td').cloneNode(true), ev = td.querySelector('.argument-evidence'), e = '';
        if (ev) { var s = ev.querySelector('strong'); if (s && /^Evidence/.test(s.textContent)) s.remove(); e = ev.innerHTML.trim(); ev.remove(); }
        return [esc(td.textContent.replace(/\s+/g, ' ').trim()), e];
      });
      var qa = (typeof QUICK_ARGUMENTS !== 'undefined' && QUICK_ARGUMENTS[slug]) || null;
      if (quick && qa && qa.length === rows.length) rows = qa.map(function (r) { return [esc(r[0]), esc(r[1])]; });
      var body = rows.map(function (r, i) {
        return '<tr><td><b>' + (i + 1) + '. ' + r[0] + '</b><span class="ev">' + r[1] + '</span></td><td class="c">' + CB + '</td><td class="c">' + CB + '</td><td class="c">' + CB + '</td></tr>';
      }).join('');
      html += '<div class="part sec2' + (first ? ' top' : '') + '">' + head() + '<h1 class="sec">Sort and Weigh: ' + esc(title) + '</h1>' +
        '<p>Read each argument and its evidence. Check the side it helps. Some arguments help both sides.</p>' +
        '<table class="srt"><colgroup><col><col style="width:1.12in"><col style="width:1.12in"><col style="width:.5in"></colgroup>' +
        '<tr><th>Argument and Evidence</th><th style="text-align:center">' + esc(pn) + '</th><th style="text-align:center">' + esc(rn) + '</th><th style="text-align:center">Both</th></tr>' + body + '</table>' +
        '<p class="top3">My side&rsquo;s three strongest arguments: <span class="bl s"></span> <span class="bl s"></span> <span class="bl s"></span></p>' +
        '<div class="stl"><h2>Steelman</h2><p class="q1">What is the other side&rsquo;s best argument? State it so fairly that they would agree you got it right.</p>' +
        lines(4, quick ? 'The other side&rsquo;s best argument is that…' : null) + '</div></div>';
    }

    if (o.parts.cards) {
      var qs = (quick && typeof QUICK_SOURCES !== 'undefined' && QUICK_SOURCES[slug]) || null;
      var cards = prep.sources.map(function (s, i) {
        return '<div class="card"><span class="k">' + esc(s.typeLabel) + '</span><br><b class="t">' + esc(s.title) + '</b><p>' + esc(qs && qs[i] ? qs[i] : s.excerpt) +
          '</p><p class="ci">Cite it as: ' + esc(s.citation) + '</p></div>';
      }).join('');
      html += '<div class="part sec2' + (first ? ' top' : (o.flow && o.parts.sort ? ' flow' : '')) + '">' + head() + '<h1 class="sec">Source Cards: ' + esc(title) + '</h1>' +
        '<p>These are the source cards from your case&rsquo;s Evidence Vault. Read them with your group. Then pick the sources you will use, from these cards or from Find Your Sources on the site, and write them on your Source Log.</p>' +
        '<div class="read">' + cards + '</div></div>';
    }
    return html;
  }

  var q = new URLSearchParams(location.search);
  var known = CASES.map(function (c) { return c[0]; });
  var want = (q.get('cases') || '').split(',').filter(function (s) { return known.indexOf(s) >= 0; });
  var pl = (q.get('parts') || 'reading,sort,cards').split(',');
  var o = { level: q.get('level') === 'quick' ? 'quick' : 'full', flow: q.get('flow') !== '0',
            parts: { reading: pl.indexOf('reading') >= 0, sort: pl.indexOf('sort') >= 0, cards: pl.indexOf('cards') >= 0 } };
  var root = document.getElementById('packets'), status = document.getElementById('print-status');
  document.body.classList.add(o.level === 'quick' ? 'q' : 'f');
  if (!want.length) { status.textContent = 'No cases chosen. Go back to the teacher page and check at least one case.'; return; }

  Promise.all(want.map(function (slug) {
    return fetch('cases/' + slug + '.html').then(function (r) { if (!r.ok) throw new Error(slug); return r.text(); })
      .then(function (t) { return [slug, new DOMParser().parseFromString(t, 'text/html')]; });
  })).then(function (docs) {
    root.innerHTML = docs.map(function (d) {
      var name = CASES[known.indexOf(d[0])][1];
      return '<section class="case" data-case="' + d[0] + '"><div class="bar noprint"><b>' + esc(name) + '</b> <button type="button" data-one="' + d[0] + '">Print This Case Only</button></div>' +
        packet(d[0], d[1], o) + '</section>';
    }).join('');
    var partNames = PARTS.filter(function (p) { return o.parts[p[0]]; }).map(function (p) { return p[1]; }).join(', ');
    status.textContent = docs.length + (docs.length === 1 ? ' case' : ' cases') + ' · ' + partNames + ' · ' + (o.level === 'quick' ? 'Quick' : 'Full');
    document.getElementById('print-all').disabled = false;
  }).catch(function (e) { status.textContent = 'Could not load a case page (' + e.message + '). Reload to try again.'; });

  document.addEventListener('click', function (e) {
    var one = e.target.getAttribute && e.target.getAttribute('data-one');
    if (e.target.id === 'print-all') { root.removeAttribute('data-only'); window.print(); }
    else if (one) {
      Array.prototype.forEach.call(root.querySelectorAll('section.case'), function (s) { s.classList.toggle('skip', s.getAttribute('data-case') !== one); });
      window.print();
      Array.prototype.forEach.call(root.querySelectorAll('section.case'), function (s) { s.classList.remove('skip'); });
    }
  });
})();
