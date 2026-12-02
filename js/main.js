import { createPhoto } from './photo-generator.js';
import { renderPictures } from './picture.js';

const photos = Array.from({ length: 25 }, (_, index) => createPhoto(index));

renderPictures(photos);
