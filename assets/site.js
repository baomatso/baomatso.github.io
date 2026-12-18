(() => {
  const path = location.pathname.replace(/\/$/, '');
  if (/^\/quyen-rieng-tu-tren-Internet(\.html)?$/.test(path)) {
    location.replace('/quyen-rieng-tu-tren-internet/' + location.search + location.hash);
    return;
  }
  // Old bookmarks may arrive through the static host's 404 page.
  const legacy = path.match(/^\/([a-z0-9-]+)\.html$/);
  if (legacy && [
    "bao-mat-tai-khoan",
    "bao-ve-danh-tinh",
    "blog",
    "dau-vet-ky-thuat-so",
    "kiem-tra-quyen-ung-dung",
    "nhan-dien-lua-dao",
    "quyen-rieng-tu-tren-internet",
    "quyen-truy-cap-ung-dung",
    "quyen-vi-tri"
].includes(legacy[1])) {
    location.replace('/' + legacy[1] + '/' + location.search + location.hash);
    return;
  }
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  function setMenu(open) {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }
  button.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      button.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!button.contains(event.target)) setMenu(false);
  });
  const top = document.createElement('button');
  top.className = 'back-to-top';
  top.type = 'button';
  top.setAttribute('aria-label', 'Trở về đầu trang');
  top.textContent = '↑';
  document.body.append(top);
  top.addEventListener('click', () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'}));
  const update = () => top.classList.toggle('is-visible', window.scrollY > 320);
  window.addEventListener('scroll', update, {passive:true});
  update();
})();
