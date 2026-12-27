// The footer for every page. Edit the list to change the footer links everywhere.
{
  const links = [
    ['https://scholar.google.com/citations?user=4Rbj_PYAAAAJ', 'Google Scholar'],
    ['https://orcid.org/0000-0001-8768-8108', 'ORCID'],
    ['https://www.researchgate.net/profile/Marlon-Mejias', 'ResearchGate'],
    // LinkedIn: add your profile address, then remove the two slashes at the start of the next line.
    // ['https://www.linkedin.com/in/YOUR-NAME', 'LinkedIn'],
    ['https://comphumandev.org', 'CHD Group'],
  ];
  const items = links.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('');

  document.currentScript.insertAdjacentHTML('beforebegin', `
<footer class="foot">
  <div class="wrap">
    <p>Marlon Mejias, Ph.D.<br>University of North Carolina at Charlotte</p>
    <ul>${items}</ul>
  </div>
</footer>`);
}
