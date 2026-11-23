// Типи у TypeScript

// **Що таке тип? Значення vs Тип, явна та неявна типізація**

/*
ЗНАЧЕННЯ — це те, що реально зберігається у змінній:
"Hello", 25, true, { name: "Ivan" }

ТИП — це опис того, ЯКОГО ВИДУ це значення:
string, number, boolean, object

ПРОСТО:
- Значення = ЩО лежить у змінній
- Тип = ЯКЕ це значення

TypeScript слідкує, щоб:
✔ у string не потрапило число
✔ у number не потрапив текст
✔ у boolean не потрапив рядок
*/

// **1. Неявна типізація**
/*
TypeScript сам визначає тип по значенню.
*/

// let userName = "Ivan";
let userAge = 25;
let isAdmin = true;

// **2. Явна типізація**
/*
Ми самі вказуємо тип змінної.
*/

let email: string = "test@example.com";
let score: number = 101;
// let isActive: boolean = false;

// **Типізація функцій**

/*
У TypeScript ми типізуємо:
1. Параметри функції
2. Те, що функція повертає
*/

// Типізація параметрів + тип повернення
const sum = (a: number, b: number): number => {
	return a + b;
};

const result = sum(5, 10);

// console.log(result);

// Типізація функції без return
const showMessage = (text: string): void => {
	console.log(text);
};

// showMessage("Hello Ivan");

// **Типізація обʼєктів**

/*
Обʼєкт теж має тип.
Ми описуємо, ЯКІ поля в ньому мають бути і ЯКОГО вони типу.
*/

const user: { name: string; age: number; isAdmin: boolean; isOnline: boolean } = {
	name: "Olga",
	age: 25,
	isAdmin: true,
	isOnline: true,
};

// **Примітивні типи + unknown**

// **1. string — рядок**
let title: string = "TypeScript";

// **2. number — число**
let price: number = 199;

// **3. boolean — true / false**
let isActive: boolean = true;

// **4. null — порожнє значення**
let empty: null = null;

// **5. undefined — не задано**
let notSet: undefined = undefined;

// **6. bigint — дуже великі числа**
let hugeNum: bigint = 99999999999999999999999999999999999999999999n;

// **7. symbol — унікальне значення**
let id: symbol = Symbol("id");

// **8. unknown — невідомий тип**
/*
unknown — означає: "я не знаю, що там буде".
Але TypeScript НЕ дозволяє працювати з unknown без перевірки.
*/

let data: unknown;

data = 10;
data = "text";
data = true;

if (typeof data === "string") {
	console.log(data.toUpperCase());
}

if (typeof data === "boolean") {
	console.log("Boolean:", data);
}

// **Оголошення змінних з типами**
// **1. Для чого вказувати тип явно?**
/*
Явна типізація потрібна, щоб:
- захистити змінну від неправильних значень
- уникнути помилок
- зробити код зрозумілим
*/

// **2. let vs const і типізація**

// --- let ---
// значення можна змінювати, але ТИП — ні

let counter: number = 0;

counter++;
counter = counter + 5;

// --- const ---
// значення і тип фіксуються одразу

const SITE_NAME: string = "MY WEB SITE";

// **Поширені помилки**

// ❌ 1. Змішування типів
let age: number = 25;
age = "35";

// ❌ 2. Забули тип у параметрі функції
const showAge = (age: number) => {};

let value: unknown = "hello";

// console.log(value.toUpperCase()); ❌ ПОМИЛКА

if (typeof value === "string") {
	console.log(value.toUpperCase()); // ✅
}

// **ВИСНОВКИ**
/*
1. Тип у TypeScript — це основа безпеки.
2. Значення — це що зберігається, тип — що це за дані.
3. Типізація функцій захищає від неправильних аргументів.
4. Типізація обʼєктів не дозволяє робити помилки в полях.
5. Примітивні типи описують прості значення.
6. unknown — безпечний тип для невідомих даних.
7. Явна типізація робить код зрозумілим і надійним.
8. let — для змінних, const — для фіксованих значень.
9. TypeScript не дає писати небезпечний код.
*/

// Виведення типів (Type Inference)

// **Що таке виведення типів (Type Inference)?**
/*
Type Inference — це коли TypeScript САМ визначає тип змінної, функції,
масиву або обʼєкта на основі значення.

ПРОСТО:
- Ти пишеш значення
- TypeScript сам розуміє тип
- І не дозволяє робити помилки

✅ Менше коду
✅ Менше типів руками
✅ Але безпечність залишається
*/

// **1. Виведення типів у змінних**

// TypeScript сам визначає тип як string
let userName = "Ivan";

// userName = 20; ❌ ПОМИЛКА — бо тип уже string

// TypeScript сам визначає тип як number
let count = 10;

// count = "10"; ❌ ПОМИЛКА

// TypeScript сам визначає тип як boolean
let isLoading = false;

// isLoading = "true"; ❌ ПОМИЛКА

// **2. Виведення типів у функціях**

/*
TypeScript може:
- визначати тип параметрів (інколи)
- майже завжди визначає тип того, що повертається (return)
*/

const multiply = (a: number, b: number) => {
	return a * b;
};

// TypeScript знає, що результат — number
const result2 = multiply(2, 5);

// result = "10"; ❌ ПОМИЛКА

// Тип return визначається як string
const makeMessage = (name: string) => {
	return "Hello, " + name;
};

// message має тип string
const message = makeMessage("Olga");

// Тип return — void (нічого не повертає)
const logInfo = (text: string) => {
	console.log(text);
};

// **3. Виведення типів у масивах**
// Масив чисел → number[]
const numbers = [10, 20, 30];
const strings: string[] = ["hello", "world"];

strings.push("!");
// strings.push(true); ПОМИЛКА

// Змішаний масив → (string | number)[]
const mixed = ["text", 10, 35, "word"];

mixed.push("new"); // ✅
mixed.push(99); // ✅
// mixed.push(true); ❌ ПОМИЛКА

// **4. Виведення типів у обʼєктах**
const guest = {
	name: "Petro",
	age: 30,
	isOnline: true,
};

// guest.age = 35; ✅
// guest.name = "Ivan"; ✅

// guest.age = "30"; ❌ ПОМИЛКА
// guest.city = "Kyiv"; ❌ ПОМИЛКА — такого поля не було

/*
TypeScript запамʼятав:
name → string
age → number
isOnline → boolean

І більше не дозволяє зламати структуру.
*/

// **5. Коли TypeScript НЕ може нормально вивести тип**

// ❌ Тип стає any — це НЕБЕЗПЕЧНО
let variable;

variable = 10;
variable = "text";
variable = true;

// Тут вже зникає захист типів

// ✅ Правильно — вказати тип явно
let safeValue: string;

safeValue = "hello";
// safeValue = 10; ❌ ПОМИЛКА

// **6. Коли КРАЩЕ вказувати тип ЯВНО**

/*
ЯВНО ВАРТО ВКАЗУВАТИ ТИП:
1. Коли змінна створюється без значення
2. Коли функція складна
3. Коли тип важливий для логіки
4. Коли працюємо з API або даними від сервера
5. Коли використовуємо unknown або any
*/

// --- 1. Змінна без значення ---
let total: number;
total = 500;

// --- 2. Складна функція ---
const calcDiscount = (price: number, percent: number): number => {
	return price - price * (percent / 100);
};

// --- 3. Дані з сервера ---
let serverResponse: unknown;

// --- 4. Масив певного типу ---
let scores: number[] = [10, 20, 30];

// **ВИСНОВКИ**
/*
1. Type Inference дозволяє писати менше типів вручну.
2. TypeScript автоматично визначає тип змінних, функцій, масивів і обʼєктів.
3. Масиви автоматично отримують тип за своїми елементами.
4. Обʼєкти отримують чітку структуру автоматично.
5. Якщо змінна створена без значення — тип стає any (це небезпечно).
6. У складній логіці та при роботі з сервером краще вказувати тип явно.
7. Type Inference робить код:
   ✅ коротшим
   ✅ безпечним
   ✅ зрозумілим
*/
