const successTemplate = document.querySelector('#success').content.querySelector('.success');
const errorTemplate = document.querySelector('#error').content.querySelector('.error');

const showMessage = (template) => {
  const message = template.cloneNode(true);
  document.body.append(message);

  const removeMessage = () => {
    message.remove();
    document.removeEventListener('keydown', onEsc);
  };

  function onEsc(evt) {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      removeMessage();
    }
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target.closest('.success__button, .error__button')) {
      removeMessage();
    }
  });

  document.addEventListener('keydown', onEsc);
};

const showSuccess = () => showMessage(successTemplate);
const showError = () => showMessage(errorTemplate);

export { showSuccess, showError };
