// ===================================================================
// **Enum**
// ===================================================================

/*
Enum (перелічення) — спосіб задати набір іменованих констант.
На відміну від Literal Types, enum компілюється у реальний JavaScript-об'єкт.
*/

// **1. Enum (перелічення)**

/*
Синтаксис: enum Name { Member, Member, ... }
Кожен член enum — це іменована константа.
Використовується як тип і як значення одночасно.
*/

enum OrderStatus {
  Pending,
  Processing,
  Shipped,
  Delivered,
  Cancelled,
}

enum Role {
  Admin,
  Editor,
  Viewer,
}

type Order = {
  id: number;
  status: OrderStatus;
  total: number;
};

type User = {
  id: number;
  name: string;
  role: Role;
};

const order: Order = {
  id: 1,
  status: OrderStatus.Pending,
  total: 500,
};

const user = {
  id: 1,
  name: 'ivan',
  role: Role.Viewer,
};

const updateStatus = (order: Order, newStatus: OrderStatus): Order => {
  order.status = newStatus;
  //   console.log(`Order #${order.id} → ${OrderStatus[newStatus]}`);
  return order;
};

const res = updateStatus(order, OrderStatus.Shipped);

// console.log(res);

// **2. Numeric enums**

/*
За замовчуванням enum — числовий: перший член = 0, далі +1.
Можна задати початкове значення вручну.
Числовий enum компілюється у двосторонній об'єкт: Name[0] = "Pending", Name["Pending"] = 0.
*/

enum HttpStatus {
  OK = 200,
  Created = 201,
  BadRequest = 400,
  Unauthorized = 401,
  NotFound = 404,
  InternalServerError = 500,
}

enum Priority {
  Low = 1,
  Medium = 2,
  High = 3,
  Critical = 4,
}

type ApiResponse = {
  status: HttpStatus;
  data: unknown;
  message: string;
};

// 200 ..... 399 - Success
const isSuccess = (status: HttpStatus): boolean => {
  return status >= HttpStatus.OK && status < HttpStatus.BadRequest;
};

// console.log(isSuccess(HttpStatus.OK));
// console.log(isSuccess(HttpStatus.BadRequest));

// console.log(HttpStatus.OK);
// console.log(HttpStatus[200]);

// **3. String enums**

/*
String enum — кожен член має явне рядкове значення.
Не має двостороннього маппінгу — тільки Name → value.
Значення читабельні у логах, мережевих запитах, базі даних.
*/

enum Direction {
  up = 'UP',
  dowm = 'DOWN',
  left = 'LEFT',
  right = 'RIGHT',
}

// ✅ String enum у функції

const move = (direction: Direction) => {
  console.log('Moving:', direction);
};

// move(Direction.up);
// move("UP"); // помилка

// **4. Автоматичні значення**

/*
Numeric enum: якщо задати перше значення — решта продовжується автоматично.
Можна задавати значення частково — решта рахується від останнього явного.
String enum: автоматичних значень немає — кожен член треба задавати явно.
*/

// ✅ Автоматичний відлік від заданого числа
enum StatusCode {
  Continue = 100,
  OK = 200,
  // Created = 201 — автоматично, але краще явно для HTTP
  BadRequest = 400,
  NotFound = 404,
}

// ✅ Частковий автоматичний відлік
enum Step {
  First = 1,
  Second, // 2 — автоматично
  Third, // 3 — автоматично
  Fourth, // 4 — автоматично
  Five,
}

// console.log(Step.Five);

// **5. Потенційні проблеми**

/*
Numeric enum дозволяє передати будь-яке число — TypeScript не перевіряє діапазон.
String enum — безпечніший: тільки явно оголошені значення.
Const enum — компілюється у числа без об'єкта, але має обмеження.
Альтернатива enum — Literal Types + type alias (без компіляції у JS).
*/

enum Status {
  Active = 1,
  Inactive = 2,
  Banned = 3,
}

// ❌ Проблема numeric enum — TypeScript приймає будь-яке число
const setStatus = (status: Status): void => {
  console.log(status);
};

// setStatus(Status.Active);

// ✅ String enum — захищений від цього
enum SafeStatus {
  Active = 'active',
  Inactive = 'inactive',
  Banned = 'banned',
}

const setSafeStatus = (status: SafeStatus): void => {
  console.log(status);
};

// setSafeStatus(SafeStatus.Active); // ✅
// setSafeStatus("active");        // ❌ ПОМИЛКА: string не є SafeStatus

// ✅ Альтернатива: Literal Types — без компіляції у JS-об'єкт
type OrderStatusLiteral =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

const setOrderStatus = (status: OrderStatusLiteral): void => {
  console.log(status);
};

// setOrderStatus('pending'); // ✅
// setOrderStatus("done");  // ❌ ПОМИЛКА

/*
Коли що використовувати:
✅ String enum   — коли значення читаються у логах / API / БД
✅ Numeric enum  — коли важливий порядок або числове порівняння (пріоритети, кроки)
✅ Literal Types — коли не потрібен JS-об'єкт і достатньо перевірки типів
❌ Numeric enum  — не використовувати там де важлива строга перевірка значень
*/

// **ВИСНОВКИ (Enum)**
/*
1. Enum — набір іменованих констант, компілюється у реальний JS-об'єкт.
2. Numeric enum: значення за замовчуванням 0, 1, 2... або від заданого числа.
3. Numeric enum має двосторонній маппінг: Name[0] = "Member" і Name["Member"] = 0.
4. String enum: кожен член має явне рядкове значення, без двостороннього маппінгу.
5. String enum безпечніший — не приймає довільні рядки, тільки члени enum.
6. Numeric enum небезпечний — TypeScript приймає будь-яке число замість члена enum.
7. Автоматичні значення: numeric enum продовжує відлік від останнього явного числа.
8. Альтернатива enum — Literal Types: не компілюється у JS, достатньо для більшості задач.
*/

// / **1. Індексні сигнатури**

/*
Синтаксис: { [key: KeyType]: ValueType }
KeyType може бути тільки string, number або symbol.
Всі значення об'єкта мають відповідати ValueType.
*/

// ✅ Базовий приклад — словник з рядковими ключами
type StatusLabels = {
  [key: string]: string;
};

const statusLabels: StatusLabels = {
  pending: 'Очікує',
  processing: 'Обробляється',
  shipped: 'Відправлено',
  delivered: 'Доставлено',
  cancelled: 'Скасовано',
};

// console.log(statusLabels['pending']); // "Очікує"
// console.log(statusLabels['shipped']); // "Відправлено"
// console.log(statusLabels['unknown']); // undefined — TypeScript не попередить

// ✅ Числові ключі — індексований масивоподібний об'єкт
type ErrorMessages = {
  [code: number]: string;
};

const errorMessages: ErrorMessages = {
  400: 'Невірний запит',
  401: 'Не авторизовано',
  404: 'Не знайдено',
  500: 'Помилка сервера',
};

// console.log(errorMessages[404]); // "Не знайдено"
// console.log(errorMessages[403]); // undefined

// ✅ Індексна сигнатура + фіксовані поля
type UserPermissions = {
  userId: number;
  role: 'admin' | 'editor' | 'viewer';
  [resource: string]: string | number; // фіксовані поля мають входити у ValueType
};

const permissions: UserPermissions = {
  userId: 1,
  role: 'admin',
  orders: 'read:write',
  products: 'read',
  users: 'read:write:delete',
};

// ✅ Динамічне формування об'єкта
type Order1 = { id: number; status: OrderStatusLiteral; total: number };

const groupByStatus = (orders: Order1[]): { [status: string]: Order1[] } => {
  const result: { [status: string]: Order1[] } = {};
  for (const order of orders) {
    if (!result[order.status]) result[order.status] = [];
    result[order.status].push(order);
  }
  return result;
};

const orders: Order1[] = [
  { id: 1, status: 'pending', total: 3000 },
  { id: 2, status: 'shipped', total: 5000 },
  { id: 3, status: 'pending', total: 1500 },
];

const grouped = groupByStatus(orders);
// console.log(grouped['pending']); // [{ id: 1, ... }, { id: 3, ... }]
// console.log(grouped['shipped']); // [{ id: 2, ... }]

// **2. Обмеження**

/*
1. KeyType — тільки string, number або symbol.
2. Всі фіксовані поля мають бути сумісні з ValueType індексної сигнатури.
3. Індексна сигнатура не гарантує наявність ключа — значення може бути undefined.
4. Не можна використовувати Literal Types як KeyType напряму.
5. Для строгої перевірки ключів — використовувати Record<Keys, Value> або mapped types.
*/

// ❌ Обмеження 1: KeyType не може бути Literal Type
// type Wrong = { ["pending" | "shipped"]: string }; // ❌ синтаксична помилка

// ❌ Обмеження 2: фіксовані поля мають входити у ValueType
// type Broken = {
// 	id: number;           // ❌ number не входить у string
// 	[key: string]: string;
// };

// ✅ Правильно — ValueType охоплює всі фіксовані поля
type Config = {
  name: string;
  version: string;
  [key: string]: string; // ✅ name і version — теж string
};

// ✅ Або розширити ValueType через union
type FlexConfig = {
  id: number;
  name: string;
  [key: string]: string | number; // ✅ охоплює і number, і string
};

// ❌ Обмеження 3: значення може бути undefined — TypeScript не завжди попереджає
type Cache = { [key: string]: string };
const cache: Cache = { user_1: 'Ivan' };

const value = cache['user_99']; // TypeScript вважає що це string — але насправді undefined
// value.toUpperCase(); // ❌ RuntimeError: Cannot read properties of undefined

// ✅ Захист через перевірку
if (cache['user_99'] !== undefined) {
  //   console.log(cache['user_99'].toUpperCase()); // ✅
}

// **ВИСНОВКИ (Індексні сигнатури)**
/*
1. Індексна сигнатура описує об'єкт з динамічними ключами: { [key: string]: ValueType }.
2. KeyType — тільки string, number або symbol.
3. Всі фіксовані поля об'єкта мають бути сумісні з ValueType.
4. Значення за невідомим ключем може бути undefined — TypeScript не завжди попереджає.
5. Індексна сигнатура + фіксовані поля — ValueType має охоплювати типи всіх полів.
6. Record<Keys, Value> — строга альтернатива: ключі обмежені конкретним типом.
7. Для динамічних структур (групування, кеш, словники) — індексна сигнатура.
8. Для фіксованого набору ключів — Record або mapped types.
*/

// ===================================================================
// **Оператор keyof**
// ===================================================================

/*
keyof — оператор що повертає union з усіх ключів типу.
Синтаксис: keyof TypeName
Результат: Literal Type union з імен усіх полів.
*/

type UserStatus = 'active' | 'inactive' | 'banned';

type Guest = {
  id: number;
  name: string;
  status: UserStatus;
};

type GuestKeys = keyof Guest; // id,name,status

const guestKeys: GuestKeys = 'name';

// **2. Простий об'єкт**

/*
Найпростіший випадок — отримати значення поля об'єкта за ключем.
Без keyof TypeScript не знає що key — це реальний ключ об'єкта.
*/

const user23: Guest = { id: 1, name: 'Ivan', status: 'active' };

type UserKey = keyof User; // "id" | "name

const getValueUnsafe = (obj: User, key: string) => {
  return obj[key as keyof User]; // доводиться кастувати вручну
};

// console.log(getValueUnsafe(user23, 'names'));

const getValue = (obj: Guest, key: GuestKeys) => {
  return obj[key];
};

// console.log(getValue(user23, 'name'));

// **ВИСНОВКИ (Оператор keyof)**
/*
1. keyof повертає union з усіх ключів типу: keyof User = "id" | "name" | "email" | "role".
2. Якщо тип змінюється — keyof оновлюється автоматично.
3. keyof у параметрі функції — TypeScript перевіряє що ключ реально існує у типі.
*/

// ===================================================================
// **Оператор typeof**
// ===================================================================

/*
typeof у TypeScript — оператор що витягує тип з існуючої змінної або значення.
Не плутати з typeof у JavaScript (перевірка типу в рантаймі).
TypeScript typeof працює тільки на рівні типів — у позиції типу.
*/

// **1. Оператор typeof**

/*
Синтаксис: typeof variableName
Результат: тип змінної, виведений TypeScript.
Використовується коли тип вже описаний через значення — не треба дублювати.
*/

// ✅ Базовий приклад — витягуємо тип з об'єкта-конфігурації
const defaultConfig = {
  host: 'localhost',
  port: '3000',
  debug: false,
  timeout: 5000,
};

type Config2 = typeof defaultConfig;
// { host: string; port: string; debug: boolean; timeout: number }

// ✅ Тепер Config можна використовувати як тип
const prodConfig: Config2 = {
  host: 'api.example.com',
  port: '443',
  debug: false,
  timeout: 10000,
};

// **2. Типізація від змінної**

/*
Якщо об'єкт вже існує — typeof дозволяє не дублювати його структуру у type.
Зміна об'єкта автоматично оновлює тип.
*/

// **ВИСНОВКИ (Оператор typeof)**
/*
1. typeof у TypeScript витягує тип з існуючої змінної — не дублюємо структуру вручну.
2. Зміна об'єкта автоматично оновлює виведений тип.
3. keyof typeof obj — union ключів об'єкта без явного type alias.
4. as const + typeof — точні Literal Types замість широких string/number.
5. typeof arr[number] — тип елемента масиву.
8. typeof не плутати з JS typeof — TypeScript typeof працює тільки на рівні типів.
*/

// **1. Enum vs union-літерали**
