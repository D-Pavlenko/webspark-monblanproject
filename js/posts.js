const posts = document.getElementById('posts');
const btnGrid = document.getElementById('btnGrid');
const btnList = document.getElementById('btnList');
const loadMoreBtn = document.querySelector('.load-more__btn');

const GRID_PAGE_SIZE = 8;
const LIST_PAGE_SIZE = 9;
let visibleCount = 0;

function getCards() {
  return Array.from(posts.querySelectorAll('.card'));
}

function isGrid() {
  return posts.classList.contains('posts--grid');
}

function updateVisibility() {
  const cards = getCards();

  cards.forEach((card, i) => {
    card.style.display = i < visibleCount ? '' : 'none';
  });

  if (isGrid()) {
    loadMoreBtn.parentElement.style.display = visibleCount < cards.length ? '' : 'none';
  } else {
    loadMoreBtn.parentElement.style.display = '';
  }
}

btnGrid.addEventListener('click', function () {
  posts.classList.add('posts--grid');
  btnGrid.classList.add('view-toggle__btn--active');
  btnList.classList.remove('view-toggle__btn--active');

  visibleCount = GRID_PAGE_SIZE;
  updateVisibility();
});

btnList.addEventListener('click', function () {
  posts.classList.remove('posts--grid');
  btnList.classList.add('view-toggle__btn--active');
  btnGrid.classList.remove('view-toggle__btn--active');

  visibleCount = LIST_PAGE_SIZE;
  updateVisibility();
});

loadMoreBtn.addEventListener('click', function () {
  visibleCount += isGrid() ? GRID_PAGE_SIZE : LIST_PAGE_SIZE;
  updateVisibility();
});

visibleCount = isGrid() ? GRID_PAGE_SIZE : LIST_PAGE_SIZE;
updateVisibility();