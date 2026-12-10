// Add the two photo paths for each piece when ready, for example:
// photos: ['images/piece-01-a.jpg', 'images/piece-01-b.jpg']
// Paths are relative to bl4nk/index.html. You can also change each title.
const pieces = [
  { title: 'Piece 01', photos: ['pics/p1.png', 'pics/p2.png'] },
  { title: 'Piece 02', photos: ['pics/p3.png', 'pics/p4.png'] },
  { title: 'Piece 03', photos: ['pics/p5.png', 'pics/p6.png'] },
  { title: 'Piece 04', photos: ['pics/p7.png', 'pics/p8.png'] },
  { title: 'Piece 05', photos: ['pics/p9.png', 'pics/p10.png'] },
  { title: 'Piece 06', photos: ['pics/p11.png', 'pics/p12.png'] },
  { title: 'Piece 07', photos: ['pics/p13.png', 'pics/p14.png'] },
  { title: 'Piece 08', photos: ['pics/p15.png', 'pics/p16.png'] },
  { title: 'Piece 09', photos: ['pics/p17.png', 'pics/p18.png'] },
  { title: 'Piece 10', photos: ['pics/p19.png', 'pics/p20.png'] },
  { title: 'Piece 11', photos: ['pics/p21.png', 'pics/p22.png'] }
];

const catalogue = document.getElementById('catalogue');
const viewer = document.getElementById('photo-viewer');
const viewerImage = document.getElementById('viewer-image');
const viewerCaption = document.getElementById('viewer-caption');

function placeholder(number, view) {
  const label = document.createElement('div');
  label.className = 'placeholder';
  const index = document.createElement('span');
  index.textContent = number;
  label.append(index, document.createTextNode(`Photo ${view} coming soon`));
  return label;
}

pieces.forEach((piece, index) => {
  const number = String(index + 1).padStart(2, '0');
  const article = document.createElement('article');
  const isNegative = index % 2 === 1;
  article.className = isNegative ? 'piece piece-negative' : 'piece';
  const header = document.createElement('div');
  header.className = 'piece-header';
  const title = document.createElement('h3');
  title.textContent = piece.title;
  const badge = document.createElement('span');
  badge.className = 'piece-number';
  badge.textContent = number;
  badge.setAttribute('aria-hidden', 'true');
  header.append(title, badge);
  const photos = document.createElement('div');
  photos.className = 'photos';
  piece.photos.forEach((src, photoIndex) => {
    const view = photoIndex + 1;
    const figure = document.createElement('figure');
    figure.className = 'photo';
    const space = document.createElement('div');
    space.className = 'photo-space';
    const caption = document.createElement('figcaption');
    caption.textContent = `Photo ${String(view).padStart(2, '0')}`;
    if (src) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'photo-button';
      button.setAttribute('aria-label', `Enlarge ${piece.title}, photo ${view}`);
      const img = document.createElement('img');
      img.src = src;
      img.alt = `${piece.title}, photo ${view}`;
      img.loading = 'lazy';
      img.addEventListener('error', () => space.replaceChildren(placeholder(number, view)));
      button.append(img);
      button.addEventListener('click', () => {
        viewerImage.src = src;
        viewerImage.alt = img.alt;
        viewerCaption.textContent = `${piece.title} / Photo ${String(view).padStart(2, '0')}`;
        viewer.showModal();
      });
      space.append(button);
    } else {
      space.append(placeholder(number, view));
    }
    figure.append(space, caption);
    photos.append(figure);
  });
  article.append(header, photos);
  catalogue.append(article);
});

viewer.querySelector('button').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => {
  if (event.target === viewer) {
    const rect = viewer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
  }
});
