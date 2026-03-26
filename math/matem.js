let word = ['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х', 'ъ'];
let word2 = ['ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э'];
let word3 = ['я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю'];
let word4 = ['й', 'ц', 'у', 'к', 'е', 'н', 'г', 'ш', 'щ', 'з', 'х', 'ъ', 'ф', 'ы', 'в', 'а', 'п', 'р', 'о', 'л', 'д', 'ж', 'э', 'я', 'ч', 'с', 'м', 'и', 'т', 'ь', 'б', 'ю'];
let str = '';
let rand;
let massive;

while (true) {
    let a = +prompt("Введите номер строки");
    switch (a) {
        case 1:
            massive = word;
            break;
        case 2:
            massive = word2;
            break;
        case 3:
            massive = word3;
            break;
        case 4:
            massive = word4;
    }


    let chois = +prompt("Введите количество символов для игры");
    for (let i = 0; i < chois; i++) {
        rand = Math.round(Math.random() * (massive.length - 1));
        str += massive[rand];
    };
    let pole = prompt("Введите " + str);
    if (pole == str) {
        alert("Выиграл");
        let b = +prompt("Хотите продолжить?Если ДА, то нажмите 1, если НЕТ, то нажмите 0");
        str = '';
        if (b != "1") {
            break;
        }
    } else {
        alert("Проиграл");
        str = '';
    };
}
