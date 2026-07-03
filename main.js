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
//Spread "розгортає" масив або об'єкт.
// const numbers = [1, 2, 3];
// const copy = [...numbers];
// console.log(copy);
//[1, 2, 3]
//Без spread:
// const numbers = [1, 2, 3];
// numbers.push(4);
// console.log(numbers);
//[1, 2, 3, 4]
//Через spread
// const numbers = [1, 2, 3];
// const newNumbers = [...numbers, 4];
// console.log(newNumbers);
//[1, 2, 3, 4]
//Тому що React краще працює, коли ти створюєш новий масив, а не змінюєш старий.
//Spread для об'єктів
// const user = {
//   name: "Люда",
//   age: 23,
// };
// const copy = {
//   ...user,
// };

// console.log(copy);
// {
//   name: "Люда",
//   age: 23
// }
//Додавання нової властивості
// const user = {
//   name: "Люда",
//   age: 23,
// };

// const newUser = {
//   ...user,
//   city: "Київ",
// };

// console.log(newUser);
// {
//   name: "Люда",
//   age: 23,
//   city: "Київ"
// }
//Об'єднання двох масивів
// const first = [1, 2];
// const second = [3, 4];
// const result = [...first, ...second];
// console.log(result);
// const obj = {
//   a: 1,
//   b: 2,
// };

// const result = {
//   ...obj,
//   b: 10,
// };

// console.log(result);
//Spread — розгортає.
//Rest — збирає.
//Rest збирає кілька значень в один масив.
// const numbers = [10, 20, 30, 40];

// const [first, ...rest] = numbers;

// console.log(first);
// console.log(rest);

// 10
// [20, 30, 40]
// const colors = ["red", "green", "blue", "yellow"];

// const [firstColor, secondColor, ...otherColors] = colors;

// console.log(firstColor);
// console.log(secondColor);
// console.log(otherColors);
// red
// green
// ["blue", "yellow"]
// function sum(...numbers) {
//   console.log(numbers);
// }

// sum(1, 2, 3, 4);
// [1, 2, 3, 4]
///////////////////Spread\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
//Ти відкрила валізу.
//Усе випало назовні.
//////////////////////Rest\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
//На підлозі лежать речі.
//Ти складаєш їх назад у валізу.
//const copy = [...numbers];//Spread
//Тому що ми розгортаємо масив numbers і створюємо новий.
//const [first, ...others] = numbers;
//✔️ Rest
//Тому що ...others збирає всі елементи, які залишилися після first, в один масив.
//function sum(...numbers) {}
//Rest.
//Тому що функція може отримати будь-яку кількість аргументів.
//Багато елементів або властивостей → один масив або об'єкт.
//////////////////////////////////////async/await\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
//Піца готується 20 хвилин.
//Якщо JavaScript чекатиме ці 20 хвилин, він нічого більше не зможе робити.
//"Я замовив піцу. Поки її готують, я займуся іншими справами."
//Саме так працює асинхронність.
// console.log("Початок");

// setTimeout(() => {
//   console.log("Минуло 2 секунди");
// }, 2000);

// console.log("Кінець");
//Виведе
// Початок
// Кінець
// (2 секунди)
// Минуло 2 секунди
/////////////////////Коли ми робимо fetch("https://...")
//Саме тому fetch() повертає Promise.
//"Обіцянку, що дані будуть пізніше."
///const promise = fetch(url);
//promise
//це ще не дані. Це лише обіцянка.
/////////////////////////////////Як отримати дані?
//Для цього існує await
//const response = await fetch(url);
//await - Зачекай, поки Promise завершиться."
//response - вже містить відповідь сервера.
//await не можна написати будь-де
//Тому потрібно створити :
//async function
// async function loadUsers() {
//   const response = await fetch(url);
// }
// async function loadUsers() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users");

//   console.log(response);
// }
//async function loadUsers() { - vМи створили функцію
//async - У цій функції буде використовуватись await
//const response = await fetch(...); :
//Робимо запит на сервер.
//Чекаємо відповідь.
//Коли відповідь прийшла — записуємо її в response.
//response — це відповідь сервера, а не список користувачів.
//Щоб отримати самі дані, потрібно ще один крок.:
//const data = await response.json();

// async function loadUsers() {
//   const response = await fetch(
//     "https://jsonplaceholder.typicode.com/users"
//   );

//   const data = await response.json();

//   console.log(data);
// }

// loadUsers();
////////////////////////////////////////Як це працює?\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
//1).fetch(...) - Отримуємо відповідь.
//2)response.json() - Перетворюємо відповідь у звичайний JavaScript-масив або об'єкт.
//3)console.log(data); - Бачимо користувачів.
//async позначає функцію як асинхронну і дозволяє використовувати всередині неї await.
//await призупиняє виконання коду, поки Promise не завершиться, а потім повертає його результат.
//Тобто await працює з будь-яким Promise, а fetch() — це лише один із прикладів.

//Проєкт №1 — Завантаження користувачів
// async function getUsers() {
//   const response = await fetch("https://jsonplaceholder.typicode.com/users");
//   const data = await response.json();
//   const users = data.map((user) => {
//     return {
//       name: user.name,
//       email: user.email,
//     };
//   });
//   console.log(names);
// }
// getUsers();
// Проєкт №2 — Відобразити лише дорослих користувачів
// const users = [
//   { name: "Анна", age: 20 },
//   { name: "Іван", age: 15 },
//   { name: "Марія", age: 25 },
//   { name: "Олег", age: 17 },
// ];

// const adults = users
//   .filter((user) => user.age >= 18)
//   .map((user) => user.name);

// console.log(adults);
// const products = [
//   { name: "Ноутбук", price: 35000 },
//   { name: "Мишка", price: 800 },
//   { name: "Клавіатура", price: 1800 },
//   { name: "Монітор", price: 12000 },
// ];
// const productNames = products
//   .filter(({ price }) => price >= 10000)
//   .map(({ name }) => name);
// console.log(productNames);
//////////1 завдання як на співбесіді
//1.Є масив:
// const numbers = [12, 5, 18, 7, 25, 2];
//Потрібно отримати:
// [24, 36, 50]
// Умови
// 1.Залишити лише числа більші за 10.
// 2.Помножити кожне число на 2.
// 3.Використати ланцюжок методів (filter() + map()).
// const result = numbers.filter((num) => num > 10).map((num) => num * 2);
// console.log(result);
///////////////////////////2 завдання\\\\\\\\\\\\\\\\\\\\\\\\\\\\
// const users = [
//   { name: "Анна", age: 20, city: "Київ" },
//   { name: "Іван", age: 17, city: "Львів" },
//   { name: "Марія", age: 25, city: "Одеса" },
// ];
//Потрібно отримати:
// [
//   {
//     name: "Анна",
//     city: "Київ",
//   },
//   {
//     name: "Марія",
//     city: "Одеса",
//   },
// ]
// Умови
//1. залишити лише користувачів від 18 років;
//2. використати деструктуризацію;
//3. повернути нові об'єкти тільки з полями name і city.
// const result = users
//   .filter(({ age }) => age >= 18)
//   .map(({ name, city }) => ({
//     name,
//     city,
//   }));
// console.log(result);
///////////////3 завдання\\\\\\\\\\\\\\\\\\\\\\\\\\\\\
// const users = [
//   { name: "Анна", age: 20 },
//   { name: "Іван", age: 17 },
//   { name: "Марія", age: 25 },
//   { name: "Олег", age: 30 },
// ];
// const result = users
//   .filter(({ age }) => age >= 18)
//   .reduce((sum, { age }) => sum + age, 0);

// console.log(result);
// const orders = [
//   { id: 1, status: "completed", total: 1200 },
//   { id: 2, status: "pending", total: 800 },
//   { id: 3, status: "completed", total: 2500 },
//   { id: 4, status: "cancelled", total: 600 },
//   { id: 5, status: "completed", total: 1000 },
// ];
// const result = orders
//   .filter(({ status }) => status === "completed")
//   .reduce((sum, { total }) => sum + total, 0);
// console.log(result);
// find() — знайти один елемент;
// some() — перевірити, чи є хоча б один елемент, який відповідає умові;
// every() — перевірити, чи всі елементи відповідають умові.
