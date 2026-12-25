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
    searchButton.disabled = true;

    // Если в поле поиска есть тег

    if (searchFormLabel.contains(selectedTag)) {
        returnTagToList();
        selectedTag.remove();
        inputField.classList.remove('hidden');
    };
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
        returnTagToList();
    };
});

// Встраивание нажатого пользователем тега в поле поиска

let searchFormLabel = document.querySelector('#search-form-label');
let selectedTag = document.createElement('button');
let recentList = document.querySelector('#recent-list');
let closestChip; // Сохранение тега, который нажал пользователь
let savedListElement; // Сохранение обертки тега и самого тега

function returnTagToList() {
    recentList.append(savedListElement);
    const tagToReturn = savedListElement; // Создание временной переменной для работы колбэка следующей функции анимации
    requestAnimationFrame(() => {
        tagToReturn.classList.remove('opacity-0');
        tagToReturn.classList.add('opacity-100');
    });
    savedListElement = null;
};

recentList.addEventListener('click', (event) => {
    closestChip = event.target.closest('.chip');
    let searchIcon = document.querySelector('#search-icon');
    if (closestChip === null) {
        return;
    } else {
        if (savedListElement) { 
            // Если уже есть тег в поле поиска - возвращаем его
            
                returnTagToList();
        };
        // Создание тега для наполнения поля поиска и добавление его внутрь

        selectedTag.classList.add('chip-inside-search');
        if (selectedTag.classList.contains('opacity-100')) {
            selectedTag.classList.remove('opacity-100');
        };
        selectedTag.textContent = closestChip.textContent;
        searchIcon.after(selectedTag);
        requestAnimationFrame(() => {
            selectedTag.classList.remove('opacity-0')
            selectedTag.classList.add('opacity-100');
        });
        inputField.value = selectedTag.textContent;
        
        savedListElement = closestChip.closest('.tag-wrap');

        // Появление крестика, скрытие поля ввода для отмены взаимодействия с ним, отмена фокуса по тегу

        updateSearchControls();
        inputField.classList.add('hidden');
        selectedTag.disabled = true;

        // Удаление обертки и тега из списка
        
        savedListElement.classList.remove('opacity-100');
        savedListElement.classList.add('opacity-0');
        savedListElement.remove();
    };
});

// Состояния для меню опций в карточке заметки

let optionsButton = document.querySelector('#options-button');
let optionsMenu = document.querySelector('#options-menu');

optionsButton.addEventListener('pointerdown', (event) => {
    document.addEventListener('click', (event) => {
        if (!(event.target.closest('#options-button'))) {
            console.log('good', event.target)
        } else {
            console.log('bad', event.target)
        };
    });
    // if (event.target.closest('#options-button') && optionsMenu.classList.contains('hidden')) {
    //     optionsMenu.classList.remove('hidden'); // Открытие меню опций
    // } else {
    //     optionsMenu.classList.add('hidden');
    // };
});

















