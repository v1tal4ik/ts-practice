# 04. Типізація функцій — TypeScript

## Зміст
1. [Функції у TypeScript](#1-функції-у-typescript)
2. [Сигнатура функції](#2-сигнатура-функції)
3. [Функції що нічого не повертають](#3-функції-що-нічого-не-повертають)
4. [Функції як типи](#4-функції-як-типи)
5. [Методи в об'єктах](#5-методи-в-обєктах)
6. [Колбеки (Callbacks)](#6-колбеки-callbacks)

---

## 1. Функції у TypeScript

У JavaScript функції не мають захисту типів — помилки видно тільки під час виконання. У TypeScript типізуємо параметри і тип повернення — помилки видно одразу.

```ts
// ❌ JavaScript — помилки тільки в рантаймі
function calcTotalJS(items, discount) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return total - total * (discount / 100);
}
calcTotalJS([{ price: 100, qty: 2 }], "10"); // ✅ JS не свариться — але NaN

// ✅ TypeScript — помилки одразу в редакторі
type CartItem = { price: number; qty: number };

const calcTotal = (items: CartItem[], discount: number): number => {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return total - total * (discount / 100);
};

// calcTotal([{ price: 100, qty: 2 }], "10"); // ❌ string не є number

// Literal Types у параметрах — тільки допустимі значення
type LogLevel = "info" | "warn" | "error";

const log = (message: string, level: LogLevel): void => {
  console.log(`[${level.toUpperCase()}] ${message}`);
};

log("Сервер запущено", "info"); // ✅
// log("Тест", "debug");        // ❌
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | У JavaScript помилки у функціях видно тільки під час виконання |
| 2 | У TypeScript типізуємо параметри і тип повернення — помилки одразу в редакторі |
| 3 | Literal Types у параметрах обмежують допустимі значення |
| 4 | `void` — тип повернення для функцій без `return` |

---

## 2. Сигнатура функції

Сигнатура функції — опис типів параметрів і типу повернення. Синтаксис: `(param: type): returnType`.

```ts
type Role = "admin" | "editor" | "viewer";
type Status = "active" | "inactive" | "banned";
type User = { id: number; name: string; status: Status };

// Типізація параметрів і типу повернення
const canPerformAction = (role: Role, action: "read" | "write" | "delete"): boolean => {
  if (role === "admin") return true;
  if (role === "editor") return action !== "delete";
  return action === "read";
};

// Необов'язкові параметри (?)
const buildApiUrl = (base: string, endpoint: string, id?: number): string => {
  return id !== undefined ? `${base}${endpoint}/${id}` : `${base}${endpoint}`;
};

buildApiUrl("https://api.com", "/users");     // ✅ без id
buildApiUrl("https://api.com", "/users", 42); // ✅ з id

// Default-параметри
const paginateUsers = (users: User[], page: number = 1, perPage: number = 10): User[] => {
  const start = (page - 1) * perPage;
  return users.slice(start, start + perPage);
};

paginateUsers(allUsers);       // ✅ сторінка 1, по 10
paginateUsers(allUsers, 2);    // ✅ сторінка 2, по 10
paginateUsers(allUsers, 1, 5); // ✅ сторінка 1, по 5
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Сигнатура функції описує типи параметрів і тип повернення |
| 2 | TypeScript перевіряє відповідність типів при виклику |
| 3 | Неявний тип повернення — через Type Inference, явний — для складної логіки |
| 4 | Необов'язкові параметри (`?`) завжди після обов'язкових, значення — `undefined` |
| 5 | Default-параметри підставляють значення якщо аргумент не передано |
| 6 | Різниця: `?` дає `undefined`, default дає конкретне значення |

---

## 3. Функції що нічого не повертають

`void` — тип повернення для функцій які виконують дію, але не повертають корисного результату.

```ts
type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";
type Order = { id: number; status: OrderStatus; total: number };

// ✅ void — виконує дію, результат не потрібен
const updateOrderStatus = (order: Order, status: OrderStatus): void => {
  order.status = status;
  console.log(`Order #${order.id} → ${status}`);
};

// ✅ void як тип колбека
const processOrders = (orders: Order[], callback: (order: Order) => void): void => {
  orders.forEach(callback);
};

// Відмінність від undefined
const logAction = (action: string): void => {
  console.log(`[LOG] ${action}`);
};

const logged = logAction("login");
// logged.toString(); // ❌ void не можна використати

// ✅ undefined — результат можна перевірити
const findOrder = (orders: Order[], id: number): Order | undefined => {
  return orders.find(o => o.id === id);
};

const found = findOrder([order], 1);
if (found !== undefined) {
  console.log(found.status); // ✅ TypeScript знає що це Order
}
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `void` — функція виконує side effect, результат не використовується |
| 2 | `undefined` — конкретне значення, яке можна перевірити і використати |
| 3 | TypeScript не дозволяє використовувати результат `void`-функції |
| 4 | `void` типовий для: логування, запису, рендеру, колбеків |
| 5 | `undefined` типовий для: пошуку, обчислень які можуть не дати результату |

---

## 4. Функції як типи

Функцію можна зберігати у змінній і описувати її тип через `type` alias.

```ts
// Type Inference — TypeScript визначає тип автоматично
const calcSubtotal = (price: number, qty: number) => price * qty;
// тип: (price: number, qty: number) => number

// type alias для функцій
type PriceFormatter = (price: number) => string;
type StatusFormatter = (status: OrderStatus) => string;
type OrderPredicate = (order: Order) => boolean;

const formatPrice: PriceFormatter = (price) => `${price} грн`;
const formatStatus: StatusFormatter = (status) => status.toUpperCase();
const isExpensive: OrderPredicate = (order) => order.total > 10000;

// type функції у полях об'єкта
type OrderHandler = {
  onSuccess: (order: Order) => void;
  onError: (message: string) => void;
  validate: (order: Order) => boolean;
};

const handler: OrderHandler = {
  onSuccess: (order) => console.log(`Order #${order.id} processed`),
  onError: (message) => console.error(`Error: ${message}`),
  validate: (order) => order.total > 0 && order.status !== "cancelled",
};

// void як тип функції — Middleware патерн
type Middleware = (order: Order, next: () => void) => void;

const runPipeline = (order: Order, middlewares: Middleware[]): void => {
  const run = (index: number): void => {
    if (index >= middlewares.length) return;
    middlewares[index](order, () => run(index + 1));
  };
  run(0);
};
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Функція у змінній отримує тип автоматично через Type Inference |
| 2 | `type` дозволяє описати сигнатуру функції і повторно використовувати її |
| 3 | Типові alias для функцій: `Formatter`, `Predicate`, `Handler` |
| 4 | `void` як тип функції описує колбеки і обробники що не повертають результат |
| 5 | Функції-типи у полях об'єктів — стандарт для конфігів і обробників подій |

---

## 5. Методи в об'єктах

Метод — це функція у властивості об'єкта. Два синтаксиси: властивість зі стрілкою і скорочений.

```ts
// Синтаксис 1: властивість з типом функції
type OrderService = {
  getById: (id: number) => Order | undefined;
  updateStatus: (id: number, status: OrderStatus) => void;
  calcTotal: (orders: Order[]) => number;
};

// Синтаксис 2: скорочений (стандарт для type і interface)
type UserService = {
  findById(id: number): User | undefined;
  hasPermission(user: User, action: "read" | "write" | "delete"): boolean;
  deactivate(user: User): void;
};

const userService: UserService = {
  findById(id) {
    return { id, name: "Ivan", role: "editor" };
  },
  hasPermission(user, action) {
    if (user.role === "admin") return true;
    if (user.role === "editor") return action !== "delete";
    return action === "read";
  },
  deactivate(user) {
    console.log(`User ${user.name} deactivated`);
  },
};

// Методи з необов'язковими і default параметрами
type CartService = {
  addItem(item: CartItem): void;
  applyDiscount(percent: number, minTotal?: number): number;
  checkout(userId: number, comment?: string): { userId: number; total: number; comment: string };
};
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Метод у об'єкті — це функція у властивості, типізується як звичайна функція |
| 2 | Два синтаксиси: властивість зі стрілкою `prop: () => T` і скорочений `method(): T` |
| 3 | Скорочений синтаксис читається краще — стандарт для `type` і `interface` |
| 4 | Параметри методів: обов'язкові, необов'язкові (`?`), зі значенням за замовчуванням |
| 5 | TypeScript перевіряє типи аргументів при кожному виклику методу |

---

## 6. Колбеки (Callbacks)

Колбек — функція, яку передають як аргумент іншій функції. Типізується прямо у сигнатурі параметра.

```ts
// Колбек з одним параметром
const processOrder = (order: Order, onComplete: (order: Order) => void): void => {
  order.status = "processing";
  onComplete(order);
};

// Колбек що повертає значення
const findUser = (users: User[], predicate: (user: User) => boolean): User | undefined => {
  return users.find(predicate);
};

findUser(users, (u) => u.role === "admin"); // ✅
// findUser(users, (u) => u.age > 18);      // ❌ age не існує у User

// Колбек з кількома параметрами
const renderOrders = (orders: Order[], render: (order: Order, index: number) => string): string[] => {
  return orders.map(render);
};

// Колбеки як type alias — для повторного використання
type OrderCallback = (order: Order) => void;
type OrderPredicate = (order: Order) => boolean;
type OrderReducer = (acc: number, order: Order) => number;

const isPending: OrderPredicate = (order) => order.status === "pending";
const sumTotal: OrderReducer = (acc, order) => acc + order.total;

const filterOrders = (orders: Order[], predicate: OrderPredicate): Order[] =>
  orders.filter(predicate);

const reduceOrders = (orders: Order[], reducer: OrderReducer, initial: number): number =>
  orders.reduce(reducer, initial);

filterOrders(orders, isPending);    // ✅
reduceOrders(orders, sumTotal, 0);  // ✅ 15000
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Колбек — функція-аргумент, типізується прямо у сигнатурі параметра |
| 2 | Синтаксис: `callback: (param: type) => returnType` |
| 3 | TypeScript перевіряє типи параметрів колбека при передачі |
| 4 | Колбек може приймати кілька параметрів — типізуємо кожен окремо |
| 5 | Якщо тип колбека повторюється — виносимо у `type` alias |
| 6 | Типові alias: `Callback`, `Predicate`, `Reducer`, `Handler` |
