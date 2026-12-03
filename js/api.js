const BASE_URL = 'https://29.javascript.htmlacademy.pro/kekstagram';

const getPhotos = async () => {
  const response = await fetch(`${BASE_URL}/data`);
  if (!response.ok) {
    throw new Error(`Ошибка загрузки фотографий: ${response.status}`);
  }
  return response.json();
};

const sendPhoto = async (formData) => {
  const response = await fetch(BASE_URL, {
    method: 'POST',
    body: formData,
  });
  if (!response.ok) {
    throw new Error(`Ошибка отправки: ${response.status}`);
  }
  return response.json();
};

export { getPhotos, sendPhoto };
