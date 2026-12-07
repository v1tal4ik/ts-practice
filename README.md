# 05. Enum, Індексні сигнатури, keyof, typeof — TypeScript

## Зміст

1. [Enum](#1-enum)
2. [Індексні сигнатури](#2-індексні-сигнатури)
3. [Оператор keyof](#3-оператор-keyof)
4. [Оператор typeof](#4-оператор-typeof)
5. [Робота з enum та альтернативи](#5-робота-з-enum-та-альтернативи)

---

## 1. Enum

Enum — набір іменованих констант, компілюється у реальний JS-об'єкт. Використовується як тип і як значення одночасно.

```ts
enum OrderStatus {
  Pending = 'pending',
  Shipped = 'shipped',
  Cancelled = 'cancelled',
}

enum Priority {
  Low = 1,
  Medium,
  High,
  Critical,
}

// Numeric enum — двосторонній маппінг
enum HttpStatus {
  OK = 200,
  NotFound = 404,
  InternalServerError = 500,
}
console.log(HttpStatus[200]); // "OK"
console.log(HttpStatus.NotFound); // 404

// String enum — тільки Name → value
const move = (direction: Direction): void => console.log(direction);
move(Direction.Up); // ✅ "UP"
// move("UP");        // ❌ string не є Direction

// Автоматичні значення
enum Step {
  First = 1,
  Second,
  Third,
  Fourth,
} // 1, 2, 3, 4

// ❌ Проблема numeric enum
const setStatus = (s: Status): void => console.log(s);
setStatus(999); // ✅ TypeScript не свариться — але 999 не існує у Status

// ✅ String enum захищений
const setSafe = (s: SafeStatus): void => console.log(s);
// setSafe("active"); // ❌ ПОМИЛКА
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Enum — набір іменованих констант, компілюється у реальний JS-об'єкт |
| 2 | Numeric enum: значення 0, 1, 2... або від заданого числа |
| 3 | Numeric enum має двосторонній маппінг: `Name[0]` = `"Member"` і `Name["Member"]` = `0` |
| 4 | String enum: явне рядкове значення, без двостороннього маппінгу |
| 5 | String enum безпечніший — не приймає довільні рядки |
| 6 | Numeric enum небезпечний — TypeScript приймає будь-яке число |
| 7 | Автоматичні значення: numeric enum продовжує відлік від останнього явного числа |
| 8 | Альтернатива — Literal Types: не компілюється у JS |

---

## 2. Індексні сигнатури

Опис об'єкта з динамічними ключами невідомими наперед. Синтаксис: `{ [key: string]: ValueType }`.

```ts
// Базовий — словник
type StatusLabels = { [key: string]: string };
const statusLabels: StatusLabels = {
  pending: 'Очікує',
  shipped: 'Відправлено',
};

// Числові ключі
type ErrorMessages = { [code: number]: string };
const errorMessages: ErrorMessages = {
  404: 'Не знайдено',
  500: 'Помилка сервера',
};

// Індексна сигнатура + фіксовані поля — ValueType має охоплювати всі поля
type UserPermissions = {
  userId: number;
  role: 'admin' | 'editor' | 'viewer';
  [resource: string]: string | number; // ✅ охоплює і number, і string
};

// Динамічне формування
const groupByStatus = (orders: Order[]): { [status: string]: Order[] } => {
  const result: { [status: string]: Order[] } = {};
  for (const order of orders) {
    if (!result[order.status]) result[order.status] = [];
    result[order.status].push(order);
  }
  return result;
};

// ❌ Обмеження — значення може бути undefined
type Cache = { [key: string]: string };
const value = cache['user_99']; // TypeScript вважає string — насправді undefined
// value.toUpperCase();          // ❌ RuntimeError

// ✅ Record — строга альтернатива
type StatusMap = Record<OrderStatus, string>;
// statusMap["unknown"] = "???"; // ❌ ПОМИЛКА: "unknown" не є OrderStatus
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Індексна сигнатура: `{ [key: string]: ValueType }` |
| 2 | `KeyType` — тільки `string`, `number` або `symbol` |
| 3 | Всі фіксовані поля мають бути сумісні з `ValueType` |
| 4 | Значення за невідомим ключем може бути `undefined` — TypeScript не завжди попереджає |
| 5 | `ValueType` має охоплювати типи всіх фіксованих полів |
| 6 | `Record<Keys, Value>` — строга альтернатива з обмеженими ключами |
| 7 | Для динамічних структур (кеш, словники) — індексна сигнатура |
| 8 | Для фіксованого набору ключів — `Record` |

---

## 3. Оператор keyof

`keyof` повертає union з усіх ключів типу. Якщо тип змінюється — `keyof` оновлюється автоматично.

```ts
type User = { id: number; name: string; email: string; role: Role };
type Order = {
  id: number;
  status: OrderStatus;
  total: number;
  createdAt: string;
};

type UserKeys = keyof User; // "id" | "name" | "email" | "role"
type OrderKeys = keyof Order; // "id" | "status" | "total" | "createdAt"

// ✅ Обмеження параметра — тільки реальні ключі
const getField = (obj: Order, key: keyof Order): Order[keyof Order] => obj[key];

getField(order, 'total'); // ✅ number
getField(order, 'status'); // ✅ OrderStatus
// getField(order, "price"); // ❌ ПОМИЛКА

// ✅ Сортування за полем
const sortOrders = (orders: Order[], key: keyof Order): Order[] =>
  [...orders].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0));

// ✅ Array<keyof T> — масив ключів
const pickFields = (user: User, keys: Array<keyof User>): Partial<User> => {
  const result: Partial<User> = {};
  for (const key of keys) result[key] = user[key] as never;
  return result;
};

pickFields(user, ['name', 'email']); // ✅
// pickFields(user, ["name", "age"]); // ❌ ПОМИЛКА

// ✅ Комбінація з union
type SharedKeys = keyof (User & Product); // тільки спільні ключі
type AllKeys = keyof User | keyof Product; // всі ключі обох типів
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `keyof` повертає union ключів типу: `keyof User` = `"id" \| "name" \| "email" \| "role"` |
| 2 | Якщо тип змінюється — `keyof` оновлюється автоматично |
| 3 | `keyof` у параметрі — TypeScript перевіряє що ключ реально існує |
| 4 | `Type[keyof Type]` — тип значення для будь-якого ключа |
| 5 | `Array<keyof T>` — масив ключів з перевіркою типів |
| 6 | `keyof (A & B)` — тільки спільні ключі обох типів |
| 7 | `keyof A \| keyof B` — всі ключі обох типів |
| 8 | Без `keyof` — ручний каст; з `keyof` — автоматична перевірка |

---

## 4. Оператор typeof

`typeof` витягує тип з існуючої змінної. Не плутати з JS `typeof` — працює тільки на рівні типів.

```ts
// Тип з об'єкта — не дублюємо структуру
const defaultConfig = { host: 'localhost', port: 3000, debug: false };
type Config = typeof defaultConfig;
// { host: string; port: number; debug: boolean }

// as const → Literal Type
const defaultStatus = 'pending' as const;
type DefaultStatus = typeof defaultStatus; // "pending", не string

// Тип з шаблонного об'єкта
const orderTemplate = { id: 0, status: 'pending' as OrderStatus, total: 0 };
type Order = typeof orderTemplate;

// keyof typeof — ключі об'єкта без явного type
const statusLabels = { pending: 'Очікує', shipped: 'Відправлено' };
type StatusKey = keyof typeof statusLabels; // "pending" | "shipped"

// as const об'єкт як enum-замінник
const HttpMethod = { GET: 'GET', POST: 'POST', PUT: 'PUT' } as const;
type HttpMethodValue = (typeof HttpMethod)[keyof typeof HttpMethod]; // "GET" | "POST" | "PUT"

// typeof arr[number] — тип елемента масиву
const defaultRoles = ['admin', 'editor', 'viewer'] as const;
type Role = (typeof defaultRoles)[number]; // "admin" | "editor" | "viewer"

// ReturnType і Parameters
const createUser = (id: number, name: string, role: Role) => ({
  id,
  name,
  role,
});
type CreatedUser = ReturnType<typeof createUser>;
type CreateUserParams = Parameters<typeof createUser>; // [number, string, Role]
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `typeof` витягує тип з існуючої змінної — не дублюємо структуру вручну |
| 2 | Зміна об'єкта автоматично оновлює виведений тип |
| 3 | `keyof typeof obj` — union ключів об'єкта без явного `type` alias |
| 4 | `as const` + `typeof` — точні Literal Types замість широких `string`/`number` |
| 5 | `typeof arr[number]` — тип елемента масиву |
| 6 | `ReturnType<typeof fn>` — тип повернення функції |
| 7 | `Parameters<typeof fn>` — типи параметрів як tuple |
| 8 | `typeof` ≠ JS `typeof` — TypeScript `typeof` тільки на рівні типів |

---

## 5. Робота з enum та альтернативи

Три підходи до іменованих констант і коли який використовувати.

```ts
// Варіант 1: enum
enum OrderStatusEnum {
  Pending = 'pending',
  Shipped = 'shipped',
}
processEnum(OrderStatusEnum.Shipped); // ✅
// processEnum("shipped");             // ❌ string не є enum

// Варіант 2: union-літерали
type OrderStatusUnion = 'pending' | 'shipped' | 'cancelled';
processUnion('shipped'); // ✅ рядок напряму

// Варіант 3: keyof typeof патерн (рекомендований)
const ORDER_STATUS = {
  Pending: 'pending',
  Shipped: 'shipped',
  Cancelled: 'cancelled',
} as const;

type OrderStatus = (typeof ORDER_STATUS)[keyof typeof ORDER_STATUS];
// "pending" | "shipped" | "cancelled"

updateStatus(ORDER_STATUS.Shipped); // ✅ через об'єкт
updateStatus('shipped'); // ✅ рядок напряму — на відміну від enum
// updateStatus("done");            // ❌ ПОМИЛКА

// Доступ у рантаймі + type guard
const allStatuses = Object.values(ORDER_STATUS);
const isValidStatus = (v: string): v is OrderStatus =>
  (Object.values(ORDER_STATUS) as string[]).includes(v);

// ❌ const enum — не використовувати з Vite/esbuild/SWC
const enum Direction {
  Up = 'UP',
  Down = 'DOWN',
} // ❌ ReferenceError у Vite
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Enum компілюється у JS-об'єкт — доступний у рантаймі, але збільшує бандл |
| 2 | Union-літерали зникають після компіляції — нульовий вплив на бандл |
| 3 | String enum безпечніший за numeric — не приймає довільні числа |
| 4 | `const enum` підставляє значення напряму — несумісний з Vite/esbuild/SWC |
| 5 | У проектах на Vite — не використовувати `const enum` |
| 6 | Патерн `keyof typeof`: `as const` об'єкт + `type = typeof OBJ[keyof typeof OBJ]` |
| 7 | `keyof typeof` патерн: сумісний з рядками, доступний у рантаймі, працює з будь-яким бандлером |
| 8 | Union — прості статуси; enum — потрібен об'єкт у рантаймі; `keyof typeof` — універсальна альтернатива |
