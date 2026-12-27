// The header and main navigation for every page. Edit the list to change the menu everywhere.
// Each page loads this file at the spot where the header belongs, without defer or async.
{
  const links = [
    ['research.html', 'Research'],
    ['publications.html', 'Publications'],
    ['assets/MMejias_CV.pdf', 'CV'],
    ['teaching.html', 'Teaching'],
    ['about.html', 'About'],
    ['contact.html', 'Contact'],
  ];
  // Matches /about.html and /about, since GitHub Pages serves both.
  const here = location.pathname.split('/').pop().replace(/\.html$/, '');
  const items = links.map(([href, label]) =>
    `<li><a href="${href}"${href === here + '.html' ? ' aria-current="page"' : ''}>${label}</a></li>`
  ).join('');

  document.currentScript.insertAdjacentHTML('beforebegin', `
<header class="site-head">
  <div class="wrap">
    <a class="name" href="index.html">Marlon Mejias, Ph.D.</a>
    <nav aria-label="Main"><ul>${items}</ul></nav>
  </div>
</header>`);
}
