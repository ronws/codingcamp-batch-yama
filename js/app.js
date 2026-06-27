var activeId = files[0].id;

function switchTab(id) {
  var tabs = document.querySelectorAll('.tab');
  var cards = document.querySelectorAll('.card');
  for (var i = 0; i < tabs.length; i++) { tabs[i].classList.remove('active'); }
  for (var i = 0; i < cards.length; i++) { cards[i].classList.remove('active'); }
  var tab = document.querySelector('.tab[data-id="' + id + '"]');
  var card = document.getElementById('card-' + id);
  if (tab) { tab.classList.add('active'); }
  if (card) { card.classList.add('active'); }
  activeId = id;
}

function buildUI() {
  var nav = document.getElementById('nav');
  var content = document.getElementById('content');
  for (var i = 0; i < files.length; i++) {
    var f = files[i];
    var isActive = i === 0;
    var tab = document.createElement('button');
    tab.className = 'tab' + (isActive ? ' active' : '');
    tab.textContent = f.title;
    tab.setAttribute('data-id', f.id);
    tab.addEventListener('click', (function(id) { return function() { switchTab(id); }; })(f.id));
    nav.appendChild(tab);
    var card = document.createElement('div');
    card.className = 'card' + (isActive ? ' active' : '');
    card.id = 'card-' + f.id;
    card.innerHTML = marked.parse(f.body);
    content.appendChild(card);
  }
}
buildUI();
