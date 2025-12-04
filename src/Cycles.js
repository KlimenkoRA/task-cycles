/*
  В функцию rangeSum() приходят два целых неотрицательных числа.
  Используя цикл for, просуммируйте все четные числа в диапазоне между этими значениями (включительно)
  и верните итоговый результат.
*/
export function rangeSum(start, end) {
    let sum_range = 0;
    for (let i = start; i <= end; i++) {
        if (i % 2 == 0) {
            sum_range += i;
        }
    }
    return sum_range;
}

/*
  В функцию iterationCount() приходит неотрицательное число.
  Используя цикл while, выполняйте деление этого числа на два до тех пор, пока результат деления больше 0.1
  и верните количество потребовавшихся итераций (т.е. сколько раз пришлось выполнить деление).
*/
export function iterationCount(a) {
    let res = a,
        i = 0;
    while (res > 0.1) {
        res /= 2;
        i++;
    }
    return i;
}

/*
  В функцию symbolsReplace() приходит строка текста.
  Используя цикл do while, замените в тексте каждый третий символ на символ нижнего подчеркивания
  и верните итоговый результат.
*/
export function symbolsReplace(message) {
    let i = 1,
        new_message = '';
    do {
        if (i % 3 == 0) {
            new_message += '_';
        } else {
            new_message += message[i - 1];
        }
        i++;
    } while (i <= message.length);
    return new_message;
}
