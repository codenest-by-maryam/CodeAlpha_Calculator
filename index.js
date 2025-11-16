
const allowedKeys = '0123456789+-*/.=';
const allowedSpecialKeys = ['Backspace', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];

display.addEventListener('keydown', function (e) {
    // Enter key = calculate
    if (e.key === 'Enter') {
        e.preventDefault();
        display.value = eval(display.value);
    }

    // Escape = AC
    if (e.key === 'Escape') {
        e.preventDefault();
        display.value = '';
    }

    // DE (Backspace) and arrow keys allowed
    if (!allowedKeys.includes(e.key) && !allowedSpecialKeys.includes(e.key)) {
        e.preventDefault();
    }
});

 // Restrict mobile/Tablet virtual keyboard input
    display.addEventListener('input', function () {
        this.value = this.value.replace(/[^0-9+\-*/.=]/g, '');
    });


