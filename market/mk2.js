// スタコレマーケット／卸市場 共通の一覧と詳細（2026-12-01）
// ページ側で window.MX = { mode:'retail'|'wholesale', line, demo, items:[...] } を置いてから読み込む。
(function(){
  const MX = window.MX, KIND = {kata:'型', gim:'ギミック', pkg:'パッケージ'};
  const grid = document.getElementById('grid'), dlg = document.getElementById('dlg');
  const f = {k:'all', i:'all', p:'all'};
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const yen = n => '¥' + n.toLocaleString('ja-JP');
  function priceHtml(x){
    if (MX.mode === 'wholesale') return x.oroshi == null ? '<span class="mx-price">準備中</span>' : `<span class="mx-price">${yen(x.oroshi)}<small>卸・1社あたり</small></span>`;
    if (x.price === 0) return '<span class="mx-free">無料</span>';
    if (x.price == null) return '<span class="mx-price">準備中</span>';
    return `<span class="mx-price">${yen(x.price)}<small>買い切り</small></span>`;
  }
  function stat(x){ return x.ready === false ? '準備中' : x.sample ? '架空の見本' : ''; }
  function match(x){
    if (f.k !== 'all' && x.k !== f.k) return false;
    if (f.i !== 'all' && x.ind !== f.i && x.ind !== 'すべて') return false;
    if (f.p === 'free' && x.price !== 0) return false;
    if (f.p === 'paid' && !(x.price > 0)) return false;
    return true;
  }
  function render(){
    const list = MX.items.filter(match);
    grid.innerHTML = list.length ? list.map(x => `<button type="button" class="mx-card" data-id="${x.id}">
      <span class="fn"><span>${esc(x.file)}</span><span>${esc(x.ind)}</span></span>
      <span class="cb"><span class="mx-kind k-${x.k}">${KIND[x.k]}</span><h3>${esc(x.name)}</h3><span class="by">${esc(x.by)}</span><p>${esc(x.use)}</p></span>
      <span class="ft">${priceHtml(x)}<span class="mx-st">${stat(x)}</span></span></button>`).join('')
      : '<p class="mx-note" style="grid-column:1/-1">この組み合わせは、まだありません。</p>';
  }
  document.querySelectorAll('.mx-filter').forEach(g => g.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    g.querySelectorAll('button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
    f[g.dataset.f] = b.dataset.v; render();
  }));
  grid.addEventListener('click', e => {
    const c = e.target.closest('.mx-card'); if (!c) return;
    const x = MX.items.find(i => i.id === c.dataset.id);
    const rows = MX.mode === 'wholesale'
      ? [['卸の価格', x.oroshi == null ? '準備中' : yen(x.oroshi) + '（1社あたり・見本）'], ['売り方の目安', x.resale], ['入れる手間', x.work], ['保守', x.support], ['つなぐ先', x.conn], ['やめるとき', x.stop]]
      : [['価格', x.price === 0 ? '無料' : x.price == null ? '準備中' : yen(x.price) + '（買い切り）'], ['別にかかる', x.extra], ['改訂', x.support], ['つなぐ先', x.conn], ['やめるとき', x.stop]];
    dlg.querySelector('.mx-dhd').innerHTML = `<button class="x" type="button" aria-label="閉じる">×</button><div class="fn">${esc(x.file)}</div>
      <span class="mx-kind k-${x.k}">${KIND[x.k]}</span><h3 id="dlgName">${esc(x.name)}</h3><div class="by">作り手：${esc(x.by)}　業種：${esc(x.ind)}</div>`;
    dlg.querySelector('.mx-dbd').innerHTML = `<h4>何に使うか</h4><p>${esc(x.use)}</p>
      <h4>${MX.mode === 'wholesale' ? '届ける先' : '向いている方'}</h4><p>${esc(x.fit)}</p>
      ${x.toc ? `<h4>中身の目次</h4><ol class="mx-toc">${x.toc.map(t => `<li>${esc(t[0])}<small>${esc(t[1])}</small></li>`).join('')}</ol>` : ''}
      <h4>${MX.mode === 'wholesale' ? '仕入れの条件' : '費用と改訂'}</h4><dl>${rows.map(r => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}</dl>
      <h4>どの商品も守ること</h4><p>AIが読むのはその案件の記録だけ。送るのは、本人が宛先と全文を確かめて押したときだけです。</p>
      <div class="mx-dac"><a class="btn" href="${MX.line}" target="_blank" rel="noopener">${MX.mode === 'wholesale' ? '仕入れを相談する' : 'この' + KIND[x.k] + 'を相談する'}</a><a class="btn line" href="${MX.demo}">体験版を触る</a></div>
      ${x.sample ? '<p class="mx-sample">この商品・作り手・価格は、出品のイメージを示す架空の見本です。</p>' : ''}`;
    dlg.querySelector('.x').addEventListener('click', () => dlg.close());
    dlg.showModal();
  });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  render();
})();
