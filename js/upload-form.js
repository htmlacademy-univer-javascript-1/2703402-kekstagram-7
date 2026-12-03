import { applyScale, DEFAULT_SCALE } from './scale.js';
import { initEffects, resetEffects } from './effects.js';
import { sendPhoto } from './api.js';
import { showSuccess, showError } from './messages.js';

const uploadForm = document.querySelector('.img-upload__form');
const uploadInput = uploadForm.querySelector('.img-upload__input');
const uploadOverlay = uploadForm.querySelector('.img-upload__overlay');
const uploadCancel = uploadForm.querySelector('.img-upload__cancel');
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const descriptionInput = uploadForm.querySelector('.text__description');
const submitButton = uploadForm.querySelector('.img-upload__submit');

const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');

const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;
const MAX_HASHTAGS = 5;
const MAX_DESCRIPTION_LENGTH = 140;

let pristine = null;

const updatePreview = () => {
  const file = uploadInput.files[0];
  if (!file) {
    return;
  }

  const imageUrl = URL.createObjectURL(file);

  previewImage.src = imageUrl;
  effectPreviews.forEach((preview) => {
    preview.style.backgroundImage = `url(${imageUrl})`;
  });
};

const openUploadForm = () => {
  uploadOverlay.classList.remove('hidden');
  applyScale(DEFAULT_SCALE);
  initEffects();
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onEscKeyDown);
};

const closeUploadForm = () => {
  uploadOverlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onEscKeyDown);

  uploadForm.reset();
  uploadInput.value = '';
  applyScale(DEFAULT_SCALE);
  resetEffects();
  if (pristine) {
    pristine.reset();
  }
};

function onEscKeyDown(evt) {
  if (evt.key === 'Escape') {
    if (document.activeElement === hashtagsInput || document.activeElement === descriptionInput) {
      return;
    }
    evt.preventDefault();
    closeUploadForm();
  }
}

uploadInput.addEventListener('change', () => {
  updatePreview();
  openUploadForm();
});

uploadCancel.addEventListener('click', closeUploadForm);

pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--invalid',
  successClass: 'img-upload__field-wrapper--valid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'span',
  errorTextClass: 'img-upload__error',
});

const validateHashtags = (value) => {
  const trimmed = value.trim();
  if (trimmed === '') {
    return true;
  }

  const hashtags = trimmed.split(/\s+/);
  if (hashtags.length > MAX_HASHTAGS) {
    return false;
  }

  const lowercased = hashtags.map((tag) => tag.toLowerCase());
  if (new Set(lowercased).size !== lowercased.length) {
    return false;
  }

  return hashtags.every((tag) => HASHTAG_REGEX.test(tag));
};

const validateDescription = (value) => value.length <= MAX_DESCRIPTION_LENGTH;

pristine.addValidator(hashtagsInput, validateHashtags, 'Некорректные хэш-теги');
pristine.addValidator(descriptionInput, validateDescription, `Не больше ${MAX_DESCRIPTION_LENGTH} символов`);

const onFormSubmit = async (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButton.disabled = true;

  try {
    await sendPhoto(new FormData(uploadForm));
    closeUploadForm();
    showSuccess();
  } catch (error){
    showError();
  } finally {
    submitButton.disabled = false;
  }
};

uploadForm.addEventListener('submit', onFormSubmit);
