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
    updateSearchControls();
});

// Функция отображения и скрытия крестика в зависимости от введенного пользователем текста

function updateSearchControls() {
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
};

// При клике на крестик

inputCancelButton.addEventListener('click', () => {
    inputCancelButton.classList.remove('opacity-100');
    inputCancelButton.classList.add('opacity-0', 'hidden');
    inputCancelButton.blur();
    inputField.value = '';
    searchButton.disabled = true;
    
    // Исчезновение тега по нажатию на крестик

    if (searchFormLabel.contains(selectedTag)) {
        selectedTag.remove();
        inputField.classList.remove('hidden');
        recentList.prepend(closestChip);
    };
});

// Встраивание нажатого пользователем тега в поле поиска

let searchFormLabel = document.querySelector('#search-form-label');
let selectedTag = document.createElement('button');
let recentList = document.querySelector('#recent-list');
let closestChip; // Сохранение тега, который нажал пользователь
let savedTag; // Сохранение предыдущего тега в поле ввода

recentList.addEventListener('click', (event) => {
    closestChip = event.target.closest('.chip');
    let searchIcon = document.querySelector('#search-icon');
    if (closestChip === null) {
        return;
    } else {
        if (savedTag) { 
            // Если уже есть тег в поле поиска - возвращаем его
            
            let tagWrap = document.createElement('li');
            tagWrap.classList.add('tag-wrap');
            tagWrap.append(savedTag);
            recentList.append(tagWrap);
            savedTag.classList.remove('opacity-0');
            savedTag.classList.add('opacity-100');
        };
        // Добавление тега внутрь поля поиска

        selectedTag.classList.add('chip-inside-search');
        selectedTag.textContent = closestChip.textContent;
        searchIcon.after(selectedTag);
        inputField.value = selectedTag.textContent;
        
        savedTag = closestChip;

        // Появление крестика, скрытие поля ввода для отмены взаимодействия с ним, отмена фокуса по тегу

        updateSearchControls();
        inputField.classList.add('hidden');
        selectedTag.disabled = true;

        // Удаление обертки и тега из списка
        
        closestChip.closest('.tag-wrap').remove();
    };
});
















