// **1. Типізація обʼєктів**

import type { Client, Order, User } from './types';

/*
Типізація обʼєкта — це опис того, ЯКУ СТРУКТУРУ має мати обʼєкт:
- які поля
- які типи цих полів

Це потрібно, щоб:
- не передати зайве поле
- не забути обовʼязкове
- не переплутати типи (число, рядок, true/false)
*/

// **Синтаксис**
/*
const name: { поле: тип; поле: тип } = обʼєкт;
*/

const user: { id: number; name: string; age: number; isAdmin: boolean } = {
  id: 1,
  name: 'John',
  age: 30,
  isAdmin: true,
};

// console.log(user.name);
// console.log(user.age);

/*
На практиці:
Так описують:
- користувачів
- працівників
- менеджерів
- адміністраторів
*/

// **2. Необʼязкові поля (?)**

/*
Іноді деякі поля можуть бути ВІДСУТНІ.
Наприклад:
- телефон
- фото
- другий email

Для цього використовують знак ?
*/

// **Синтаксис**
/*
поле?: тип;
*/

const profile: {
  id: number;
  name: string;
  email?: string;
  avatar?: string;
  phone?: string;
} = {
  id: 2,
  name: 'Jane',
  email: 'jane@example.com',
};

// console.log(profile.avatar); // undefined

/*
На практиці:
- профіль ще не заповнений
- дані прийшли не повністю
- користувач не вказав телефон
*/

// **3. Поля тільки для читання (readonly)**

/*
Є поля, які НЕ МОЖНА змінювати після створення:
- id
- номер замовлення
- системний ключ

Для цього використовують readonly
*/

// **Синтаксис**
/*
readonly поле: тип;
*/

const product: { readonly id: number; title: string; price: number } = {
  id: 101,
  title: 'Laptop',
  price: 1500,
};

if (product.id === 101) {
  //   console.log('Product is Macbook');
} else {
  //   console.log('Product is not Macbook');
}

product.title = 'New Laptop'; // ✅ можна
// product.id = 2000; ❌ помилка

/*
На практиці:
readonly допомагає:
- уникнути зламаних даних
- захистити логіку програми
*/

// **4. Вкладені обʼєкти**

/*
У реальних проєктах обʼєкти РІДКО бувають простими.
Часто всередині є:
- профіль
- контакти
- адреса
- налаштування
*/

// **Синтаксис**
/*
поле: {
	поле: тип;
	поле: тип;
}
*/

const customer: {
  id: number;
  profile: {
    firstName: string;
    lastName: string;
    age: number;
  };
  contacts: { email: string; phone?: string };
  address: { city: string; street: string; house: string }; //   or use type Address
} = {
  id: 5,
  profile: {
    firstName: 'Alice',
    lastName: 'Smith',
    age: 28,
  },
  contacts: {
    email: 'test@gmail.com',
  },
  address: {
    city: 'New York',
    street: '5th Avenue',
    house: '10',
  },
};

// console.log(customer.profile.firstName); // Alice

/*
На практиці так виглядають:
- дані користувача з сервера
- анкети
- дані доставки
*/

// **5. Створення alias типів через type**

/*
type дозволяє створити ШАБЛОН обʼєкта.
Щоб не копіювати одну і ту ж структуру 100 разів.
*/

// **Синтаксис**
/*
type Назва = {
	поле: тип;
}
*/

// DRY dont repeat yourself - не повторюйся

const userA: User = {
  id: 1,
  name: 'Max',
  age: 30,
  isActive: true,
  isOnline: true,
};

const userB: User = {
  id: 2,
  name: 'Anna',
  age: 22,
  isActive: false,
  isOnline: false,
};

// console.log(userA.name, userB.name);

/*
На практиці:
- список користувачів
- таблиці
- запити до API
*/

// **6. Повторне використання alias-типів**

/*
Один тип можна вставляти в інший.
Так будують складні системи:
- замовлення
- кошики
- покупки
*/

const order: Order = {
  id: 100,
  products: [
    { id: 1, title: 'Phone', price: 10000 },
    { id: 2, title: 'Case', price: 500 },
  ],
  total: 10500,
  isPaid: true,
};

// console.log(order.products[0].id);

/*
На практиці:
- інтернет-магазини
- оплати
- доставка
*/

// **7. Вкладені типи**

/*
Великі обʼєкти зручно розбивати на маленькі типи.
Це робить код чистішим.
*/

// type Address = {
//   city: string;
//   street: string;
//   house: number;
// };

// type Client = {
//   readonly id: number;
//   name: string;
//   address: Address;
// };

const client: Client = {
  id: 7,
  name: 'Oleg',
  address: {
    city: 'Lviv',
    street: 'Franko',
    house: 15,
  },
};

// **ВИСНОВКИ**
/*
1. Типізація обʼєктів — це основа безпечного коду.
2. Необовʼязкові поля потрібні для реальних даних.
3. readonly захищає важливі значення.
4. Вкладені обʼєкти — стандарт будь-якого API.
5. type прибирає копіпаст.
6. Повторне використання типів економить час.
7. Вкладені типи роблять код охайним.
*/

// Що таке interface і для чого він потрібен?**

/*
interface — це спосіб опису ФОРМИ ОБʼЄКТА.

Він говорить програмі:
- які поля ОБОВʼЯЗКОВО мають бути
- які типи у цих полів

interface НЕ створює обʼєкти.
Він лише описує ПРАВИЛА для обʼєктів.
*/

// **Синтаксис**
/*
interface Назва {
	поле: тип;
}
*/

interface Person {
  name: string;
  age: number;
}

const person: Person = {
  name: 'Ivan',
  age: 25,
};

// console.log(person.name);

/*
На практиці interface використовують для:
- користувачів
- товарів
- замовлень
- даних з сервера
*/

// **1. Схожість type та interface**

/*
І type, і interface використовуються для опису ОБʼЄКТІВ.
Вони допомагають:
- уникати помилок
- контролювати структуру даних
- робити код зрозумілим
*/

// **Через type**

type UserType = {
  id: number;
  name: string;
  age: number;
};

const user1: UserType = {
  id: 1,
  name: 'Ivan',
  age: 25,
};

// **Через interface**

interface UserInterface {
  id: number;
  name: string;
  age: number;
}

const user2: UserInterface = {
  id: 2,
  name: 'Olga',
  age: 30,
};

// **2. Відмінності між type та interface**

/*
Основна різниця:

interface:
- створений спеціально для ОБʼЄКТІВ
- підтримує злиття оголошень

type:
- універсальніший
- може описувати НЕ ТІЛЬКИ обʼЄКТИ
*/

// type ----> interface special for OBJECT

// ✅ interface
interface ProductInterface {
  id: number;
  title: string;
  price: number;
}

// ✅ type
type ProductType = {
  id: number;
  title: string;
  price: number;
};

const productA: ProductInterface = {
  id: 1,
  title: 'Phone',
  price: 10000,
};

const productB: ProductType = {
  id: 2,
  title: 'Laptop',
  price: 35000,
};

// console.log(productA.title);
// console.log(productB.title);

// **3. Union та інші типи **

/*
Union — це коли змінна МОЖЕ МАТИ КІЛЬКА ТИПІВ.

Простими словами:
або цей тип, або інший
*/

// **Синтаксис**
/*
type Назва = тип1 | тип2;
*/

// Статус привзки банківської картки: success, error, pending

type CardStatus = 'success' | 'error' | 'pending';

type Theme = 'light' | 'dark';

let cardBindingStatus: CardStatus = 'pending';

cardBindingStatus = 'success';

cardBindingStatus = 'error';

// cardBindingStatus = 'compeleted' - спрацює захист, такого типу в змінні немає ❌ не дозволено

/*
На практиці Union використовують для:
- статусів запитів
- ролей користувачів
- режимів роботи
*/

// ✅ Union з числами та рядками

type Id = string | number;

let userId: Id = 10;
userId = 'abc123';

// console.log(userId);

/*
interface НЕ ВМІЄ робити Union.
Це одна з головних причин, чому існує type.
*/

// **4. Declaration merging (злиття оголошень) — тільки для interface**

interface Car {
  brand: string;
}
interface Car {
  price: number;
}
interface Car {
  isOwn: boolean;
}

const myCar: Car = {
  brand: 'BMW',
  price: 20000,
  isOwn: true,
};

// console.log(myCar.brand);

/*
type так робити НЕ МОЖЕ.
Його не можна оголошувати двічі.
*/

/*
На практиці:
Declaration merging використовують:
- у бібліотеках
- у фреймворках
- для розширення сторонніх типів
*/

// **5. Що краще використовувати: type чи interface?**

/*
Принцип простий:

✅ Якщо описуєш ОБʼЄКТ — використовуй interface
✅ Якщо потрібні:
- кілька типів (Union)
- складні комбінації
— використовуй type
*/

// **ВИСНОВКИ**
/*
1. interface — це шаблон для обʼєктів.
2. type — універсальніший.
3. І type, і interface використовують для типізації.
4. Union робиться тільки через type.
5. Declaration merging працює тільки з interface.
6. Для звичайних обʼєктів у 90% випадків використовують interface.
*/

// **1. Типізація масивів**

/*
Типізація масиву — це опис того:
- ЯКІ дані можна зберігати в масиві
- ЯКОГО вони типу

Це потрібно, щоб:
- не запхати в масив “щось не те”
- уникнути помилок у логіці
- мати підказки від редактора
*/

// **Синтаксис**
/*
тип[]   або   Array<тип>
*/

const numbers: number[] = [10, 20, 30, 40];
const names: string[] = ['Ivan', 'Olga', 'Max'];

// console.log(numbers[0]);
// console.log(names[1]);

/*
На практиці:
- списки товарів
- списки імен
- результати з сервера
*/

// **2. Масиви значень одного типу**

/*
Це найпоширеніший випадок:
масив містить ОДИН тип даних.
*/

const prices: number[] = [100, 250, 400, 999];
const isActiveFlags: boolean[] = [true, false, true];

// console.log(prices[2]);
// console.log(isActiveFlags[1]);

/*
На практиці:
- ціни
- оцінки
- перемикачі (true / false)
*/

// **3. Масиви з union-типами**

/*
Іноді масив може містити НЕ ОДИН тип,
а кілька можливих.

Для цього використовують Union.
*/

// **Синтаксис**
/*
(type1 | type2)[]
*/

type IdSmash = string | number;

const ids: IdSmash[] = [1, 2, 'abc', 'user-10'];

if (typeof ids[3] === 'string') {
  //   console.log(ids[3].toUpperCase());
}
if (typeof ids[0] === 'number') {
  //   console.log(ids[0]);
}

/*
На практиці:
- id з сервера (число або рядок)
- змішані дані з форм
*/

// **4. Масиви обʼєктів**

/*
У реальних проєктах найчастіше
працюють САМЕ З МАСИВАМИ ОБʼЄКТІВ:
- список користувачів
- список товарів
- список замовлень
*/

interface User {
  id: number;
  name: string;
  age: number;
}

const users: User[] = [
  { id: 1, name: 'Ivan', age: 25 },
  { id: 2, name: 'Anna', age: 22 },
  { id: 3, name: 'Max', age: 30 },
];

/*
На практиці:
- таблиці
- списки з API
- карточки товарів
*/

// **5. Вкладені масиви (масиви масивів)**

/*
Вкладений масив — це коли всередині масиву
знаходяться ЩЕ МАСИВИ.

Часто використовується:
- таблиці
- матриці
- ігрові поля
*/

// **Синтаксис**
/*
type[][]
*/

const matrix: number[][] = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

// console.log(matrix[0][1]); // 2
// console.log(matrix[2][2]); // 9

/*
На практиці:
- шахова дошка
- таблиці Excel
- координатні сітки
*/

// **6. Масиви булевих значень**

/*
Масив boolean зберігає:
true або false
*/

const switches: boolean[] = [true, false, false, true];

// console.log(switches[0]); // true
// console.log(switches[2]); // false

/*
На практиці:
- активні кнопки
- вибір чекбоксів
- дозволи (доступ / заборона)
*/

// **7. Масиви дат**

/*
Дата в TypeScript — це тип Date.
Можна робити масив дат.
*/

const dates: Date[] = [
  new Date('2024-01-01'),
  new Date('2024-05-10'),
  new Date(),
];

// console.log(dates[0]);
// console.log(dates[2]);

/*
На практиці:
- історія входів
- події календаря
- бронювання
*/

// **8. Масиви інших типів**

/*
Можна створювати масиви:
- рядків
- чисел
- обʼєктів
- дат
- union-типів
- вкладених структур
*/

// ✅ Масив статусів (union)
type Status = 'loading' | 'success' | 'error';

const statuses: Status[] = ['loading', 'success', 'error'];
// console.log(statuses);

// ✅ Масив обʼєктів з вкладеними масивами
type Order = {
  id: number;
  products: string[];
  isPaid: boolean;
};

const orders: Order[] = [
  { id: 1, products: ['Phone', 'Case'], isPaid: true },
  { id: 2, products: ['Laptop'], isPaid: false },
];

// console.log(orders[0].products[1]);
// console.log(orders[1].isPaid);

// **ВИСНОВКИ**
/*
1. Типізація масивів захищає від помилок.
2. Найчастіше використовують масиви одного типу.
3. Union дозволяє зберігати кілька типів у масиві.
4. Масиви обʼєктів — основа будь-якого реального проєкту.
5. Вкладені масиви використовуються для таблиць і матриць.
6. Можна типізувати масиви boolean, Date та будь-яких інших типів.
7. Чим точніша типізація — тим безпечніший код.
*/

// **1. Кортежі (Tuples)**

/*
Кортеж — це спеціальний тип масиву, де:
- КОЖНА ПОЗИЦІЯ має СВІЙ ТИП
- КІЛЬКІСТЬ елементів ФІКСОВАНА

На відміну від звичайного масиву:
- масив → багато однакових типів
- кортеж → кожен елемент має СВІЙ тип
*/

// **Синтаксис**
/*
[type1, type2, type3]
*/

const userData: [number, string, boolean] = [1, 'Ivan', true];

// console.log(userData[0]); // 1
// console.log(userData[1]); // Ivan
// console.log(userData[2]); // true

/*
❌ Так НЕ МОЖНА:
userData[0] = "text";  // помилка
userData.push(100);   // небажано (ламає логіку)

✅ Так МОЖНА:
userData[1] = "Max";
*/

/*
На практиці:
- дані користувача
- відповіді з API
- координати
- статус + повідомлення
*/

// **2. Іменовані типи кортежів**

/*
Щоб не плутатися у звичайному кортежі,
можна ДАТИ НАЗВИ КОЖНІЙ ПОЗИЦІЇ.
Це робить код ЗРОЗУМІЛІШИМ.
*/

// **Синтаксис**
/*
[назва: тип, назва: тип]
*/

type UserTuple = [id: number, name: string, isAdmin: boolean];

const userInfo: UserTuple = [10, 'Olga', false];

// console.log(userInfo[0]); // id
// console.log(userInfo[1]); // name
// console.log(userInfo[2]); // isAdmin

/*
На практиці:
- повернення даних з функцій
- логін + статус + роль
- скорочені структури з сервера
*/

// **3. Деструктуризація кортежів**

/*
Кортежі зручно одразу "розпаковувати"
у змінні через деструктуризацію.
*/

const coords: [number, number] = [50, 120];

const [x, y] = coords;

// console.log(x); // 50
// console.log(y); // 120

/*
✅ Переваги:
- короткий код
- зрозумілі назви
*/

// ✅ Приклад з користувачем
const authData: [string, boolean] = ['token123', true];

const [token, isAuth] = authData;

// console.log(token);
// console.log(isAuth);

/*
На практиці:
- координати
- дані авторизації
- налаштування
*/

// **4. Обмеження типів за позиціями**

/*
ГОЛОВНА ФІШКА кортежів:
КОЖНА ПОЗИЦІЯ МАЄ СВІЙ ТИП.

TypeScript СТРОГО контролює:
- що ти кладеш
- КУДИ ти кладеш
*/

const productInfo: [string, number, boolean] = ['Laptop', 35000, true];

// ✅ правильно
productInfo[0] = 'Phone';
productInfo[1] = 20000;
productInfo[2] = false;

// ❌ помилки типів
// productInfo[0] = 100;
// productInfo[1] = "Text";
// productInfo[2] = "yes";

/*
На практиці:
- назва + ціна + наявність
- статус + код + повідомлення
- роль + id + доступ
*/

// ✅ Приклад статусу відповіді
type ApiResponse = [status: number, message: string, success: boolean];

const response: ApiResponse = [200, 'OK', true];

// console.log(response);

// **5. readonly кортежі**

/*
readonly кортеж — це кортеж, який
НЕ МОЖНА ЗМІНЮВАТИ після створення.

Використовується для:
- констант
- конфігурацій
- незмінних налаштувань
*/

// **Синтаксис**
/*
readonly [тип, тип]
*/

const config: readonly [string, number, boolean] = ['API_KEY', 3000, true];

// console.log(config[0]);
// console.log(config[1]);

// ❌ Заборонено:
// config[0] = "NEW_KEY";
// config.push(123);

/*
На практиці:
- порти
- ключі
- системні прапорці
*/

// **6. Кортежі у функціях (повернення кількох значень)**

/*
Функція може повертати НЕ ОДНЕ значення,
а КІЛЬКА через кортеж.
*/

const getUserShort = (): [number, string] => {
  return [1, 'Sofia'];
};

const [userID, userName] = getUserShort();

// console.log(userID);
// console.log(userName);

/*
На практиці:
- id + імʼя
- результат + статус
- значення + помилка
*/

// **ВИСНОВКИ**
/*
1. Кортеж — це масив з фіксованою довжиною та чіткими типами.
2. Кожна позиція в кортежі має СВІЙ тип.
3. Іменовані кортежі роблять код зрозумілішим.
4. Деструктуризація дозволяє швидко отримати значення.
5. Кортежі ідеально підходять для пар значень.
6. readonly кортежі захищають дані від змін.
7. Кортежі часто використовуються для повернення кількох значень з функції.
*/
