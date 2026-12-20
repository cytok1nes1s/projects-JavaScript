let isItKeyboardNavigation = false; // Флаг клавиатурной навигации

// Изменение флага в зависимости от типа навигации

document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
        isItKeyboardNavigation = true;

        // При навигации с клавиатуры убираем возможность фокуса кнопки, если пользователь ничего не ввел в поле ввода
        if (!(inputField.value.trim())) {
            inputCancelButton.setAttribute('disabled', '');
        }
        // А если пользователь что-либо ввел в поле, то кнопка снова становится доступной для клавиутурной навигации
        else {
            inputCancelButton.removeAttribute('disabled');
        };
        
    };
});

// События кнопки "Найти" при нажатии клавиши Enter 

document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && event.target.id === 'search-button') {
        event.target.classList.remove('scale-103', 'hover:scale-103', 'focus:scale-103', 'focus-visible:bg-brand-light');
        event.target.classList.add('scale-97', 'bg-brand-dark');
    };
});

document.addEventListener('keyup', (event) => {
    if (event.key === 'Enter' && event.target.id === 'search-button') {
        event.target.classList.remove('scale-97', 'bg-brand-dark');
        event.target.classList.add('scale-103', 'hover:scale-103', 'focus:scale-103', 'focus-visible:bg-brand-light');
    };
});

// Убираем преезагрузку страницы браузером при отправке формы

let searchForm = document.querySelector('#search-form');

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
});

document.addEventListener('pointerdown', (event) => {
    isItKeyboardNavigation = false;
    inputCancelButton.removeAttribute('disabled');
    let closestFocusableInput = event.target.closest('.focusable-input');
    if (closestFocusableInput) {
        closestFocusableInput.classList.remove('ring-2', 'ring-brand'); // Если пользователь нажмет на поле ввода мышью после навигации к нему через Tab, обводка уберётся
    };
});

// Обработчик события фокуса (всплывающий) - применение стилей обводки

document.addEventListener('focusin', (event) => {
    let closestFocusableInput = event.target.closest('.focusable-input');
    if (isItKeyboardNavigation && closestFocusableInput) {
        closestFocusableInput.classList.add('ring-2', 'ring-brand');
    };
    // if (isItKeyboardNavigation === true && event.target.closest('.focusable-tag')) {
    //      closestFocusableInput.classList.add('ring-2', 'ring-brand');
    // };
});

// Обработчик потери фокуса - отмена стилей обводки

document.addEventListener('focusout', (event) => {
    let closestFocusableInput = event.target.closest('.focusable-input');
    if (closestFocusableInput) {
        closestFocusableInput.classList.remove('ring-2', 'ring-brand');
    };
});

// Отображение и скрытие крестика в зависимости от введенного пользователем текста

let inputField = document.querySelector('#search');
let inputCancelButton = document.querySelector('#input-cancel-button');

inputField.addEventListener('input', () => {
    if (inputField.value.trim()) {
        inputCancelButton.classList.remove('opacity-0');
        inputCancelButton.classList.add('opacity-100');
    } else {
        inputCancelButton.classList.remove('opacity-100');
        inputCancelButton.classList.add('opacity-0');
    };
});

inputCancelButton.addEventListener('click', () => {
    inputCancelButton.classList.remove('opacity-100');
    inputCancelButton.classList.add('opacity-0');
    inputField.value = '';
    inputCancelButton.blur();
});










