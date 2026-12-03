const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;

const scaleControlSmaller = document.querySelector('.scale__control--smaller');
const scaleControlBigger = document.querySelector('.scale__control--bigger');
const scaleControlValue = document.querySelector('.scale__control--value');
const uploadPreviewImage = document.querySelector('.img-upload__preview img');

let currentScale = DEFAULT_SCALE;

const applyScale = (value) => {
  currentScale = value;
  scaleControlValue.value = `${currentScale}%`;
  uploadPreviewImage.style.transform = `scale(${currentScale / 100})`;
};

const onSmallerClick = () => {
  const next = currentScale - SCALE_STEP;
  applyScale(next < MIN_SCALE ? MIN_SCALE : next);
};

const onBiggerClick = () => {
  const next = currentScale + SCALE_STEP;
  applyScale(next > MAX_SCALE ? MAX_SCALE : next);
};

scaleControlSmaller.addEventListener('click', onSmallerClick);
scaleControlBigger.addEventListener('click', onBiggerClick);

export { applyScale, DEFAULT_SCALE };
