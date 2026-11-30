# 03. Union Types — TypeScript

## Зміст
1. [Union Types](#1-union-types)
2. [Union тип для масиву](#2-union-тип-для-масиву)
3. [Union тип у полях обʼєкта](#3-union-тип-у-полях-обєкта)
4. [Перевірка типів через typeof](#4-перевірка-типів-через-typeof)
5. [Комбінування Union з Type Alias](#5-комбінування-union-з-type-alias)
6. [Literal Types](#6-literal-types)
7. [Типізація конфігурацій, статусів, кнопок](#7-типізація-конфігурацій-статусів-кнопок)

---

## 1. Union Types

Змінна може мати один з кількох типів. Синтаксис: `тип1 | тип2`.

```ts
let id: number | string;
id = 10;       // ✅
id = "abc123"; // ✅
// id = true;  // ❌ boolean не входить в union

const printId = (id: number | string): void => {
  console.log("ID:", id);
};
```

**Навіщо:** id (число або рядок), статуси, відповіді з сервера, поля форм.

---

## 2. Union тип для масиву

Масив може містити елементи різних типів через Union. Синтаксис: `(тип1 | тип2)[]`.

```ts
const mixed: (number | string)[] = [1, "two", 3, "four"];
const ids: (number | string)[] = [1, 2, "abc", "user-10"];

ids.push(4);     // ✅
ids.push("xyz"); // ✅
// ids.push(true); // ❌
```

**Навіщо:** списки id з різних джерел, змішані дані з форм, відповіді API з непостійним типом.

---

## 3. Union тип у полях обʼєкта

Поля обʼєкта також можуть мати Union тип.

```ts
type Product = {
  id: number | string;
  title: string;
  price: number;
  discount?: number | string;
};

type Order = {
  id: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  total: number;
};

const order: Order = { id: 1, status: "pending", total: 5000 };
// order.status = "done"; // ❌ не входить в union
```

**Навіщо:** статуси замовлень, ролі користувачів, поля з різними форматами даних.

---

## 4. Перевірка типів через typeof

Коли змінна має Union тип — перед використанням специфічних методів треба перевірити тип.

```ts
const formatId = (id: number | string): string => {
  if (typeof id === "string") {
    return id.toUpperCase(); // ✅ тільки для string
  }
  return id.toFixed(0); // ✅ тільки для number
};

const printValue = (value: number | string | boolean): void => {
  if (typeof value === "number") {
    console.log("Число:", value * 2);
  } else if (typeof value === "string") {
    console.log("Рядок:", value.toUpperCase());
  } else {
    console.log("Булеве:", value ? "так" : "ні");
  }
};
```

**Важливо:** без `typeof` TypeScript не дозволить викликати методи, які є тільки у одного з типів Union.

---

## 5. Комбінування Union з Type Alias

Type Alias + Union = зручний спосіб описати набір допустимих значень і повторно використовувати його.

```ts
type Status = "active" | "inactive" | "banned";
type Role = "admin" | "editor" | "viewer";
type UserId = number | string;

type User = {
  id: UserId;
  name: string;
  status: Status;
  role: Role;
};

const changeStatus = (user: User, newStatus: Status): User => {
  return { ...user, status: newStatus };
};

// Комбінування кількох alias
type AdminOrEditor = "admin" | "editor";

const canEdit = (role: AdminOrEditor): boolean => {
  return role === "admin" || role === "editor";
};
```

**Навіщо:** ролі та права доступу, статуси сутностей, режими роботи компонентів.

---

## 6. Literal Types

Тип з конкретними допустимими значеннями, а не весь тип.

```ts
// string → будь-який рядок
// "admin" → ТІЛЬКИ рядок "admin"

let direction: "left" | "right" | "up" | "down";
direction = "left";  // ✅
// direction = "forward"; // ❌

let statusCode: 200 | 201 | 400 | 404 | 500;
statusCode = 200; // ✅
// statusCode = 302; // ❌

// Literal як тип повернення
const getRole = (isAdmin: boolean): "admin" | "user" => {
  return isAdmin ? "admin" : "user";
};
```

**Навіщо:** напрямки руху, HTTP-методи, коди відповіді, фіксовані значення конфігурації.

---

## 7. Типізація конфігурацій, статусів, кнопок

Literal Types роблять код самодокументованим — одразу видно, які значення допустимі.

```ts
type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
type ButtonVariant = "primary" | "secondary" | "danger" | "ghost";
type ButtonSize = "sm" | "md" | "lg";
type Theme = "light" | "dark" | "system";
type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

type Button = {
  label: string;
  variant: ButtonVariant;
  size: ButtonSize;
  disabled?: boolean;
};

type AppConfig = {
  theme: Theme;
  language: "uk" | "en" | "de";
  fontSize: "small" | "medium" | "large";
};

const submitBtn: Button = { label: "Зберегти", variant: "primary", size: "md" };
const config: AppConfig = { theme: "dark", language: "uk", fontSize: "medium" };
// config.theme = "blue"; // ❌
```

**Навіщо:** UI-компоненти, налаштування застосунку, статуси сутностей, API-запити.

---

## Висновки

| # | Теза |
|---|---|
| 1 | Union Type дозволяє змінній мати кілька можливих типів |
| 2 | Синтаксис Union: `тип1 \| тип2 \| тип3` |
| 3 | Масиви з Union: `(тип1 \| тип2)[]` |
| 4 | Поля обʼєктів також можуть мати Union тип |
| 5 | `typeof` обовʼязковий перед використанням специфічних методів Union |
| 6 | Type Alias + Union = зручний спосіб описати допустимі значення |
| 7 | Literal Type — конкретні допустимі значення замість широкого типу |
| 8 | Literal Types роблять код самодокументованим |
| 9 | Literal Types + Union = потужний інструмент для обмежених наборів значень |
| 10 | Ідеально підходять для статусів, варіантів UI, конфігурацій, HTTP-методів |
