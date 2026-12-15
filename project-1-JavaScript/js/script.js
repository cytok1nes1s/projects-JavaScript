let isItKeyboardNavigation = false; // Флаг клавиатурной навигации

// Изменение флага в зависимости от типа навигации

document.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
        isItKeyboardNavigation = true;
    };
});

document.addEventListener('pointerdown', (event) => {
    isItKeyboardNavigation = false;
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
    if (isItKeyboardNavigation === true && event.target.closest('.focusable-tag')) {
         closestFocusableInput.classList.add('ring-2', 'ring-brand');
    };
});

// Обработчик потери фокуса - отмена стилей обводки

document.addEventListener('focusout', (event) => {
    let closestFocusableInput = event.target.closest('.focusable-input');
    if (closestFocusableInput) {
        closestFocusableInput.classList.remove('ring-2', 'ring-brand');
    };
});








