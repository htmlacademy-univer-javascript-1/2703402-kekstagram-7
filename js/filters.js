/* eslint-disable no-unused-vars */


import { debounce } from './utils.js';

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const imgFilters = document.querySelector('.img-filters');

const FILTERS = {
  default: 'filter-default',
  random: 'filter-random',
  discussed: 'filter-discussed',
};

const getRandomUniquePhotos = (photos, count) => {
  const shuffled = [...photos];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
};

const getDiscussedPhotos = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);

const applyFilter = (filter, photos) => {
  switch (filter) {
    case FILTERS.random:
      return getRandomUniquePhotos(photos, RANDOM_PHOTOS_COUNT);
    case FILTERS.discussed:
      return getDiscussedPhotos(photos);
    default:
      return photos;
  }
};

const setActiveButton = (activeButton) => {
  imgFilters.querySelectorAll('.img-filters__button').forEach((button) => {
    button.classList.toggle('img-filters__button--active', button === activeButton);
  });
};

const initFilters = (photos, renderCallback) => {
  imgFilters.classList.remove('img-filters--inactive');

  let currentFilter = FILTERS.default;

  const updatePhotos = debounce(() => {
    const filtered = applyFilter(currentFilter, photos);
    renderCallback(filtered);
  }, DEBOUNCE_DELAY);

  const onFilterClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    const filterId = button.id;
    if (filterId === currentFilter) {
      return;
    }

    currentFilter = filterId;
    setActiveButton(button);
    updatePhotos();
  };

  imgFilters.addEventListener('click', onFilterClick);
};

export { initFilters };


/*
import { debounce } from './utils.js';

const RANDOM_PHOTOS_COUNT = 10;
const DEBOUNCE_DELAY = 500;

const imgFilters = document.querySelector('.img-filters');
// eslint-disable-next-line no-unused-vars
const filterDefault = imgFilters.querySelector('#filter-default');
// eslint-disable-next-line no-unused-vars
const filterRandom = imgFilters.querySelector('#filter-random');
const filterDiscussed = imgFilters.querySelector('#filter-discussed');

const FILTERS = {
  default: 'filter-default',
  random: 'filter-random',
  discussed: 'filter-discussed',
};

const getRandomUniquePhotos = (photos, count) => {
  const shuffled = [...photos];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
};

const getDiscussedPhotos = (photos) =>
  [...photos].sort((a, b) => b.comments.length - a.comments.length);

const applyFilter = (filter, photos) => {
  switch (filter) {
    case FILTERS.random:
      return getRandomUniquePhotos(photos, RANDOM_PHOTOS_COUNT);
    case FILTERS.discussed:
      return getDiscussedPhotos(photos);
    default:
      return photos;
  }
};

const setActiveButton = (activeButton) => {
  imgFilters.querySelectorAll('.img-filters__button').forEach((button) => {
    button.classList.toggle('img-filters__button--active', button === activeButton);
  });
};

const initFilters = (photos, renderCallback) => {
  imgFilters.classList.remove('img-filters--inactive');

  let currentFilter = FILTERS.default;

  const updatePhotos = debounce(() => {
    const filtered = applyFilter(currentFilter, photos);
    renderCallback(filtered);
  }, DEBOUNCE_DELAY);

  const onFilterClick = (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button) {
      return;
    }

    const filterId = button.id;
    if (filterId === currentFilter) {
      return;
    }

    currentFilter = filterId;
    setActiveButton(button);
    updatePhotos();
  };

  imgFilters.addEventListener('click', onFilterClick);
};

export { initFilters };
 */
