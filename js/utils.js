const getRandomInteger = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const getRandomElement = (array) =>
  array[getRandomInteger(0, array.length - 1)];

const debounce = (callback, delay = 500) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      callback(...args);
    }, delay);
  };
};

export { getRandomInteger, getRandomElement, debounce };
