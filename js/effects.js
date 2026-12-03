const EFFECTS = {
  none: { min: 0, max: 100, step: 1, start: 100, filter: () => 'none' },
  chrome: { min: 0, max: 1, step: 0.1, start: 1, filter: (v) => `grayscale(${v})` },
  sepia: { min: 0, max: 1, step: 0.1, start: 1, filter: (v) => `sepia(${v})` },
  marvin: { min: 0, max: 100, step: 1, start: 100, filter: (v) => `invert(${v}%)` },
  phobos: { min: 0, max: 3, step: 0.1, start: 3, filter: (v) => `blur(${v}px)` },
  heat: { min: 1, max: 3, step: 0.1, start: 3, filter: (v) => `brightness(${v})` },
};

const DEFAULT_EFFECT = 'none';

const effectLevelFieldset = document.querySelector('.img-upload__effect-level');
const effectLevelValue = document.querySelector('.effect-level__value');
const effectLevelSlider = document.querySelector('.effect-level__slider');
const effectRadios = document.querySelectorAll('.effects__radio');
const previewImage = document.querySelector('.img-upload__preview img');

let currentEffect = DEFAULT_EFFECT;
let slider = null;
let sliderCreated = false;

const updateEffect = (value) => {
  const effect = EFFECTS[currentEffect];
  previewImage.style.filter = effect.filter(value);
  effectLevelValue.value = value;
};

const onSliderUpdate = () => {
  if (slider) {
    updateEffect(Number(slider.get()));
  }
};

const createSlider = () => {
  noUiSlider.create(effectLevelSlider, {
    range: { min: 0, max: 100 },
    start: 100,
    step: 1,
    connect: 'lower',
  });

  slider = effectLevelSlider.noUiSlider;
  slider.on('update', onSliderUpdate);
  sliderCreated = true;
};

const setEffect = (effectName) => {
  currentEffect = effectName;

  if (effectName === DEFAULT_EFFECT) {
    effectLevelFieldset.classList.add('hidden');
    previewImage.style.filter = 'none';
    effectLevelValue.value = EFFECTS[DEFAULT_EFFECT].start;
    return;
  }

  effectLevelFieldset.classList.remove('hidden');

  const effect = EFFECTS[effectName];

  // Сброс слайдера на начальное значение эффекта
  slider.updateOptions({
    range: { min: effect.min, max: effect.max },
    start: effect.start,
    step: effect.step,
  });

  // Применяем эффект с начальным уровнем сразу (не ждём update)
  updateEffect(effect.start);
};

const onEffectChange = (evt) => {
  if (evt.target.matches('.effects__radio')) {
    setEffect(evt.target.value);
  }
};

const initEffects = () => {
  if (!sliderCreated) {
    createSlider();
    effectRadios.forEach((radio) => radio.addEventListener('change', onEffectChange));
  }
  setEffect(DEFAULT_EFFECT);
};

const resetEffects = () => {
  effectRadios.forEach((radio) => {
    radio.checked = radio.value === DEFAULT_EFFECT;
  });
  setEffect(DEFAULT_EFFECT);
};

export { initEffects, resetEffects };
