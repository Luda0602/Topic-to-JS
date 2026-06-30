//Масив — це список значень в одній змінній.
//Перебір масиву через for...of
//1.Потрібно знайти суму всіх чисел.
//Паттерн 2 Накопичення
// const numbers = [3, 7, 2, 9, 4];

// let sum = 0;

// for (const number of numbers) {
//   sum += number;
// }

// console.log(sum);
//2.Потрібно знайти найбільше число.
//Патерн 1 Пошук найкращого
// const numbers = [5, 12, 7, 30, 9];
// let maxNum = numbers[0];
// for (const num of numbers) {
//   if (maxNum < num) {
//     maxNum = num;
//   }
// }
// console.log(maxNum);
//3.отримати новий масив лише з чисел, більших за 10
//Патерн 3 Перебирач масиву
// const numbers = [5, 12, 7, 30, 9];
// let result = [];
// for (const num of numbers) {
//   if (num > 10) {
//     result.push(num);
//   }
// }
// console.log(result);
//4.Потрібно отримати новий масив лише зі слів, довжина яких більша за 3 символи.
// const words = ["кіт", "собака", "дім", "сонце", "луг"];
// const result = [];
// for (const word of words) {
//   if (word.length > 3) {
//     result.push(word);
//   }
// }
// console.log(result);

//Фільтрація масиву через for...of
//filter const result = words.filter(word => word.length > 3);
//filter() створює новий масив, у який потрапляють лише ті елементи, що пройшли перевірку.
//const result = numbers.filter(num => num > 10);
//console.log(result);
//У filter() функція повинна повернути true або false.

//1.Потрібно отримати новий масив, у якому будуть лише парні числа.
// const numbers = [3, 8, 15, 22, 5, 18];
// const result = numbers.filter((num) => num % 2 === 0);
// console.log(result);
//2.Потрібно отримати новий масив, у якому будуть лише слова, що починаються на літеру "т".
// const words = ["кіт", "собака", "лев", "автомобіль", "дім", "телефон"];

// const result = words.filter((word) => word[0] === "т");

// console.log(result); // ["телефон"]

///map() проходить по кожному елементу масиву і створює новий масив, у якому кожен
// елемент — це результат твоєї функції.
//const result = array.map((item) => {
//return нове_значення;
//});
//1.Потрібно помножити кожне число на 2.
// const numbers = [1, 2, 3, 4];
// const result = numbers.map((num) => num * 2);
// console.log(result);
///2.Тобто до кожного числа додати 1.
// const numbers = [5, 10, 15, 20];
// const result = numbers.map((num) => num + 1);
// console.log(result);
//3. const names = ["Анна", "Іван", "Марія"];

// const result = names.map((name) => `Привіт, ${name}!`);

// console.log(result);
// [
//   "Привіт, Анна!",
//   "Привіт, Іван!",
//   "Привіт, Марія!"
// ]
///reduce() використовується тоді, коли потрібно отримати одне кінцеве значення з усього масиву.
//const numbers = [5, 10, 15];
///const result = numbers.reduce((sum, num) => {
//return sum + num;
//}, 0);
//console.log(result);
//1.знайти суму всіх чисел через reduce().
// const numbers = [2, 4, 6, 8];
// const result = numbers.reduce((sum, num) => {
//   return sum + num;
// }, 0);
// console.log(result);
// const result = fruits.reduce((count, fruit) => {
//   if (!count[fruit]) {
//     count[fruit] = 0;
//   }

//   count[fruit]++;

//   return count;
// }, {});

// console.log(result);

//Деструктуризація — це спосіб дістати значення з масиву або об'єкта і записати
// їх в окремі змінні.
// const numbers = [10, 20];
//Без деструктуризації:
// const first = numbers[0];
// const second = numbers[1];

// console.log(first); // 10
// console.log(second); // 20
//З деструктуризацією
// const numbers = [10, 20];

// const [first, second] = numbers;

// console.log(first); // 10
// console.log(second); // 20
///Якщо потрібно лише другий елемент
// const numbers = [10, 20, 30];
// const [, second] = numbers;
// console.log(second)
//об'єкт Без деструктуризації:
// const user = {
//   name: "Анна",
//   age: 20,
// };
// const name = user.name;
// const age = user.age;
//З деструктуризацією
// const { name, age } = user;
// console.log(name); // Анна
// console.log(age); // 20
//Задача1
// const colors = ["red", "green", "blue"];
// const [firstColor, secondColor, thirdColor] = colors;
// console.log(firstColor);
//Задача 2
// const user = {
//   name: "Люда",
//   age: 23,
//   city: "Київ",
// };
// const { name, age, city } = user;
// console.log(name);
// console.log(age);
// console.log(city);
//Можна задавати значення за замовчуванням.
//Ти можеш перейменовувати змінні.
// const user = {
//   name: "Люда",
//   age: 23,
// };
// const { name: userName, age: userAge } = user;

// console.log(userName);
// console.log(userAge);
//Задача 3
// const car = {
//   brand: "BMW",
//   year: 2022,
// };
// const { brand: carBrand, year: carYear } = car;
// console.log(carBrand);
// console.log(carYear);
//оператор ... (spread).
