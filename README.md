# 02. Structure Data — TypeScript

## Зміст
1. [Типізація обʼєктів](#1-типізація-обєктів)
2. [Необʼязкові поля `?`](#2-необязкові-поля-)
3. [Поля тільки для читання `readonly`](#3-поля-тільки-для-читання-readonly)
4. [Вкладені обʼєкти](#4-вкладені-обєкти)
5. [Type alias](#5-type-alias)
6. [Повторне використання типів](#6-повторне-використання-типів)
7. [Interface](#7-interface)
8. [type vs interface](#8-type-vs-interface)
9. [Union типи](#9-union-типи)
10. [Declaration merging](#10-declaration-merging)
11. [Типізація масивів](#11-типізація-масивів)
12. [Кортежі (Tuples)](#12-кортежі-tuples)
13. [Excess property checks](#13-excess-property-checks)
14. [ReadonlyArray](#14-readonlyarray)
15. [Index Access Types](#15-index-access-types)

---

## 1. Типізація обʼєктів

Опис структури обʼєкта — які поля є і якого вони типу.

```ts
const user: {
  id: number;
  name: string;
  isAdmin: boolean;
} = { id: 1, name: "Ivan", isAdmin: false };
```

**Навіщо:** не передати зайве поле, не забути обовʼязкове, не переплутати типи.

---

## 2. Необʼязкові поля `?`

Поле може бути відсутнє — TypeScript не вимагає його при створенні обʼєкта.

```ts
const profile: {
  id: number;
  name: string;
  phone?: string; // може бути відсутнє
} = { id: 10, name: "Olga" };
```

**Навіщо:** профіль не заповнений, дані прийшли не повністю.

---

## 3. Поля тільки для читання `readonly`

Поле не можна змінити після створення обʼєкта.

```ts
const product: {
  readonly id: number;
  title: string;
} = { id: 1001, title: "Laptop" };

product.title = "New Laptop"; // ✅
// product.id = 2000;         // ❌ помилка
```

**Навіщо:** захист `id`, номерів замовлень, системних ключів.

---

## 4. Вкладені обʼєкти

Обʼєкти можуть містити інші обʼєкти всередині.

```ts
const customer: {
  id: number;
  profile: { firstName: string; lastName: string };
  address: { city: string; street: string };
} = {
  id: 5,
  profile: { firstName: "Sofia", lastName: "Bondar" },
  address: { city: "Kyiv", street: "Shevchenka" },
};
```

**Навіщо:** стандарт для даних з сервера, анкет, доставки.

---

## 5. Type alias

`type` — шаблон структури, щоб не копіювати опис обʼєкта щоразу.

```ts
type User = {
  id: number;
  name: string;
  isActive: boolean;
};

const userA: User = { id: 1, name: "Max", isActive: true };
const userB: User = { id: 2, name: "Anna", isActive: false };
```

**Навіщо:** прибирає копіпаст, один тип — для багатьох змінних.

---

## 6. Повторне використання типів

Один тип можна вставляти в інший для побудови складних структур.

```ts
type Product = { id: number; title: string; price: number };

type Order = {
  id: number;
  products: Product[]; // масив Product
  total: number;
  isPaid: boolean;
};
```

**Навіщо:** інтернет-магазини, кошики, замовлення.

---

## 7. Interface

`interface` — опис форми обʼєкта. Не створює обʼєкти, лише описує правила.

```ts
interface Person {
  name: string;
  age: number;
}

const person: Person = { name: "Ivan", age: 25 };
```

**Навіщо:** моделі користувачів, товарів, даних з API.

---

## 8. type vs interface

| Можливість | `type` | `interface` |
|---|---|---|
| Опис обʼєкта | ✅ | ✅ |
| Union типи | ✅ | ❌ |
| Declaration merging | ❌ | ✅ |
| Примітиви, кортежі | ✅ | ❌ |

**Правило:**
- `interface` — для моделей обʼєктів
- `type` — для Union, складних комбінацій

---

## 9. Union типи

Змінна може мати один з кількох типів.

```ts
type Status = "success" | "loading" | "error";
let requestStatus: Status = "loading";

type Id = number | string;
let userId: Id = 10;
userId = "abc123";
```

**Навіщо:** статуси запитів, ролі, id з сервера (число або рядок).

---

## 10. Declaration merging

Тільки `interface` можна оголошувати кілька разів — вони зливаються.

```ts
interface Car { brand: string }
interface Car { price: number }

const myCar: Car = { brand: "BMW", price: 20000 }; // ✅
```

**Навіщо:** розширення сторонніх типів у бібліотеках і фреймворках.

---

## 11. Типізація масивів

```ts
const numbers: number[] = [10, 20, 30];
const names: string[] = ["Ivan", "Olga"];

// Union у масиві
const ids: (number | string)[] = [1, "abc", 2];

// Масив обʼєктів
interface User { id: number; name: string }
const users: User[] = [{ id: 1, name: "Ivan" }];

// Вкладений масив
const matrix: number[][] = [[1, 2], [3, 4]];
```

**Навіщо:** списки товарів, користувачів, результати з API.

---

## 12. Кортежі (Tuples)

Масив з фіксованою кількістю елементів, де кожна позиція має свій тип.

```ts
const userData: [number, string, boolean] = [1, "Ivan", true];

// Іменований кортеж
type UserTuple = [id: number, name: string, isAdmin: boolean];

// Деструктуризація
const [x, y] = [50, 120] as [number, number];

// readonly кортеж
const config: readonly [string, number] = ["API_KEY", 3000];

// Повернення кількох значень з функції
const getUser = (): [number, string] => [1, "Sofia"];
const [id, name] = getUser();
```

**Навіщо:** координати, дані авторизації, відповіді з API, повернення кількох значень.

---

## 13. Excess property checks

TypeScript забороняє передавати поля, яких немає в типі.

```ts
type User = { id: number; name: string };

const user: User = {
  id: 1,
  name: "Ivan",
  // age: 25 ❌ поля немає в типі
};
```

**Навіщо:** ловити помилки на етапі компіляції, уникати "зайвих" полів.

---

## 14. ReadonlyArray

Масив, який не можна змінювати після створення.

```ts
const nums: ReadonlyArray<number> = [10, 20, 30];

// nums.push(40); ❌
// nums[1] = 50;  ❌

const doubled = nums.map(n => n * 2); // ✅ новий масив
```

**Навіщо:** константні списки, дані з API, які не треба змінювати.

---

## 15. Index Access Types

Витягування типу конкретного поля обʼєкта або елемента масиву.

```ts
type Product = { id: number; title: string; price: number };

type PriceType = Product["price"]; // number

type Users = { id: number; name: string }[];
type UserType = Users[number]; // тип одного елемента масиву
```

**Навіщо:** повторне використання типів полів, динамічна типізація складних структур.

---

## Висновки

| # | Теза |
|---|---|
| 1 | Типізація обʼєктів — основа безпечного коду |
| 2 | `?` дозволяє описувати реальні неповні дані |
| 3 | `readonly` захищає критичні поля від змін |
| 4 | Вкладені обʼєкти — стандарт будь-якого API |
| 5 | `type` прибирає копіпаст і будує складні типи |
| 6 | `interface` — для моделей обʼєктів, `type` — для всього іншого |
| 7 | Union дозволяє змінній мати кілька можливих типів |
| 8 | Declaration merging — унікальна можливість `interface` |
| 9 | Масиви типізуються через `тип[]` або `Array<тип>` |
| 10 | Кортеж — масив з фіксованою структурою та типами за позицією |
| 11 | Excess property checks ловить зайві поля на етапі компіляції |
| 12 | `ReadonlyArray` захищає масиви від мутацій |
| 13 | Index Access Types дозволяє витягувати типи полів для повторного використання |
