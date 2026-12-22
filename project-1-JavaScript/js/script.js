let isItKeyboardNavigation = false; // Флаг клавиатурной навигации

// Изменение флага в зависимости от типа навигации

document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
        isItKeyboardNavigation = true;
    };
});

// Кнопка "Найти" при нажатии клавиши Enter 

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
        searchButton.disabled = true;
    };
});

// При отправке формы

let searchForm = document.querySelector('#search-form');

searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    inputField.value = '';
    inputCancelButton.classList.remove('opacity-100');
    inputCancelButton.classList.add('opacity-0', 'hidden');
});

// Если пользователь нажмет на поле ввода мышью после навигации к нему через Tab, обводка уберётся

document.addEventListener('pointerdown', (event) => {
    isItKeyboardNavigation = false;
    let closestFocusableInput = event.target.closest('.focusable-input');
    if (closestFocusableInput) {
        closestFocusableInput.classList.remove('ring-2', 'ring-brand'); 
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

// Обработчик потери фокуса (всплывающий) - отмена стилей обводки

document.addEventListener('focusout', (event) => {
    let closestFocusableInput = event.target.closest('.focusable-input');
    if (closestFocusableInput) {
        closestFocusableInput.classList.remove('ring-2', 'ring-brand');
    };
});

// Отображение и скрытие крестика в зависимости от введенного пользователем текста

let inputField = document.querySelector('#search');
let inputCancelButton = document.querySelector('#input-cancel-button');
let searchButton = document.querySelector('#search-button');

inputField.addEventListener('input', () => {
    inputCancelButton.classList.add('opacity-100');
    inputCancelButton.classList.remove('hidden', 'opacity-0');
    if (inputField.value.trim()) {

        // Применение disabled-стилей к кнопке

        searchButton.disabled = false;
    } else {
        searchButton.disabled = true;
    };

    // При полной очистке поля через Backspace убираем крестик

    if (!(inputField.value)) {
        inputCancelButton.classList.remove('opacity-100');
        inputCancelButton.classList.add('opacity-0', 'hidden');
    };
});

// При клике на крестик

inputCancelButton.addEventListener('click', () => {
    inputCancelButton.classList.remove('opacity-100');
    inputCancelButton.classList.add('opacity-0', 'hidden');
    inputCancelButton.blur();
    inputField.value = '';
    searchButton.disabled = true;
});











