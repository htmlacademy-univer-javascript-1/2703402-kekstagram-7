const bigPicture = document.querySelector('.big-picture');
const bigPictureImg = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const socialComments = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const cancelButton = bigPicture.querySelector('.big-picture__cancel');

const COMMENTS_PER_PORTION = 5;

let currentComments = [];
let shownCommentsCount = 0;

const createComment = ({ avatar, name, message }) => {
  const li = document.createElement('li');
  li.className = 'social__comment';

  const img = document.createElement('img');
  img.className = 'social__picture';
  img.src = avatar;
  img.alt = name;
  img.width = 35;
  img.height = 35;

  const p = document.createElement('p');
  p.className = 'social__text';
  p.textContent = message;

  li.append(img, p);
  return li;
};

/**
 * Обновляет счётчик показанных комментариев
 */
const updateCommentsCounter = () => {
  commentCountBlock.innerHTML =
    `${shownCommentsCount} из <span class="comments-count">${currentComments.length}</span> комментариев`;
};

/**
 * Добавляет следующую порцию комментариев (по 5)
 */
const renderNextComments = () => {
  const nextPortion = currentComments.slice(
    shownCommentsCount,
    shownCommentsCount + COMMENTS_PER_PORTION
  );

  const fragment = document.createDocumentFragment();
  nextPortion.forEach((comment) => {
    fragment.append(createComment(comment));
  });
  socialComments.append(fragment);

  shownCommentsCount += nextPortion.length;
  updateCommentsCounter();

  // Если показали все — прячем кнопку
  if (shownCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  }
};

const fillBigPicture = ({ url, description, likes, comments }) => {
  bigPictureImg.src = url;
  bigPictureImg.alt = description;

  likesCount.textContent = likes;
  socialCaption.textContent = description;

  // Сбрасываем состояние комментариев
  currentComments = comments;
  shownCommentsCount = 0;
  socialComments.innerHTML = '';

  // Показываем счётчик и кнопку (по ТЗ 8.11 — убрать hidden)
  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  // Первая порция комментариев
  renderNextComments();
};

const closeBigPicture = () => {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEscKeyDown);
};

function onEscKeyDown(evt) {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
}

const openBigPicture = (photo) => {
  fillBigPicture(photo);
  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeyDown);
};

cancelButton.addEventListener('click', closeBigPicture);
commentsLoader.addEventListener('click', renderNextComments);

export { openBigPicture };
