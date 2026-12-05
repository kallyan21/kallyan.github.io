(function () {
  var input = document.getElementById('q');
  var box = document.getElementById('results');
  var main = document.getElementById('main-area');
  if (!input) return;
  var index = null;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function load(cb) {
    if (index) return cb();
    fetch(window.SEARCH_URL).then(function (r) { return r.json(); }).then(function (d) { index = d; cb(); });
  }
  function run() {
    var q = input.value.trim().toLowerCase();
    if (!q) { box.hidden = true; main.hidden = false; return; }
    load(function () {
      var words = q.split(/\s+/);
      var hits = index.filter(function (p) {
        var hay = (p.title + ' ' + p.tags + ' ' + p.category + ' ' + p.content).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      });
      main.hidden = true; box.hidden = false;
      box.innerHTML = hits.length ? hits.map(function (p) {
        return '<a class="card" href="' + esc(p.url) + '"><div class="card-body"><h2>' + esc(p.title) +
          '</h2><p>' + esc(p.excerpt) + '</p><div class="meta"><span>' + esc(p.date) + '</span><span class="cat">' +
          esc(p.category) + '</span></div></div></a>';
      }).join('') : '<p class="none">No posts match “' + esc(input.value) + '”.</p>';
    });
  }
  input.addEventListener('input', run);
})();
