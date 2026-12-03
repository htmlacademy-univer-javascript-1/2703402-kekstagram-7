import { getPhotos } from './api.js';
import { renderPictures } from './picture.js';
import { initFilters } from './filters.js';
import { showError } from './messages.js';
import './upload-form.js';

getPhotos()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos, renderPictures);
  })
  .catch(() => {
    showError();
  });
