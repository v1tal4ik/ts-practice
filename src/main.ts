import type {
  LogLevel,
  Role,
  Action,
  ApiMethod,
  CartItem,
  User,
  ApiRequestOptions,
  OrderStatus,
  Order,
} from './types';

// ===================================================================
// **Функції у TypeScript**
// ===================================================================

/*
У JavaScript функції не мають захисту типів — помилки видно тільки під час виконання.
У TypeScript типізуємо параметри і тип повернення — помилки видно одразу.
*/

function calcTotalJS(items, discount) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return total - total * (discount / 100);
}

// const result = calcTotalJS([{ price: 1, qty: 1 }], 2);
// const result2 = calcTotalJS('not array', 10); - помилка

// **2. Той самий приклад у TypeScript**

function calcTotalTS(items: CartItem[], discount: number) {
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  return total - total * (discount / 100);
}

const result = calcTotalTS([{ price: 100, qty: 2 }], 2);

// console.log(result);

// const result2 = calcTotalTS('not array', 2);

// console.log(result2);

const log = (message: string, level: LogLevel) => {
  if (level === 'error') {
    console.error(`[${level.toUpperCase()}]:${message}`);
    return;
  }
  if (level === 'warn') {
    console.info(`[${level.toUpperCase()}]:${message}`);
    return;
  }

  console.log(`[${level.toUpperCase()}]:${message}`);
};

// log('hello', 'error');

// **ВИСНОВКИ (Функції у TypeScript)**
/*
1. У JavaScript помилки у функціях видно тільки під час виконання.
2. У TypeScript типізуємо параметри і тип повернення — помилки одразу в редакторі.
3. Literal Types у параметрах обмежують допустимі значення.
4. void — тип повернення для функцій без return.
*/

// ===================================================================
// **Сигнатура функції**
// ===================================================================

/*
Сигнатура функції — опис типів параметрів і типу повернення.
Синтаксис: (param: type, param: type): returnType => {}
*/

const canPerformAction = (role: Role, action: Action): boolean => {
  if (role === 'admin') return true;
  if (role === 'editor') return action !== 'delete';
  return action === 'read';
};

// const result2 = canPerformAction('admin', 'delete');
// const result3 = canPerformAction('viewer', 'delete');
// const result4 = canPerformAction('user', 'read');

// console.log(result4);

// **2. Тип повернення (return type)**

const createUser = (id: number, name: string): User => {
  if (id === 3) {
    return { id, name, role: 'editor' };
  }
  return { id, name, role: 'viewer' };
};

const user = createUser(1, 'Ivan');
const user2 = {
  id: 3,
  name: 'Vika',
  role: 'user',
};
// console.log(createUser(2, 'Vasyl'));
// console.log(createUser(3, 'Oleksiy'));

const formatUserLabel = (user: User): string => {
  return `[${user.role.toUpperCase()}] ${user.name}`;
};

// console.log(formatUserLabel(user2));

// ✅ Повертає boolean
const isUserAdmin = (user: User): boolean => user.role === 'admin';

// **3. Неявний тип повернення**

/*
TypeScript сам визначає тип повернення через Type Inference.
Явно вказувати рекомендується для складних функцій і публічного API.
*/

const applyDiscount = (price: number, percent: number) => {
  return price - price * (percent / 100);
};

const filterAdminUsers = (users: User[]) => {
  return users.filter((u) => u.role === 'admin');
};

// Явний тип — краще для складної логіки
const getUserRole = (user: User): Role => {
  if (user.role === 'admin') return 'admin';
  if (user.id > 1000) return 'viewer';
  return 'editor';
};

// **4. Необовʼязкові параметри**
/*
Параметр зі знаком ? — необовʼязковий, якщо не передати — буде undefined.
Синтаксис: param?: type
Необовʼязкові параметри завжди після обовʼязкових.
*/

const buildApiUrl = (base: string, endpoint: string, id?: number): string => {
  return id !== undefined ? `${base}${endpoint}/${id}` : `${base}${endpoint}`;
};

// console.log(buildApiUrl('https://api.com', '/users'));

// **5. Приклад з кількома необовʼязковими параметрами**

const buildRequest = (
  url: string,
  method: ApiMethod,
  body?: object,
  token?: string
) => {
  return { url, method, body, token };
};

buildRequest('/api/users', 'GET');
buildRequest('/api/users', 'POST', { name: 'Ivan' });
buildRequest('/api/users/1', 'PUT', { name: 'Ivan' }, 'Bearer xyz');
buildRequest('/api/users/1', 'PUT', undefined, 'Bearer xyz');

// ✅ Перевірка наявності перед використанням
const sendRequest = (options: ApiRequestOptions): void => {
  if (options.token) console.log('Auth:', options.token);
  if (options.body) console.log('Body:', options.body);
  console.log(`${options.method} ${options.url}`);
};

// **6. Параметри зі значеннями за замовчуванням**

/*
Якщо параметр не передано — використовується значення за замовчуванням.
Синтаксис: param: type = defaultValue

Різниця:
- param?: type   → не передано = undefined
- param = value  → не передано = значення за замовчуванням
*/

const calc = (a: number, b: number, c = 100) => {
  return a + b + c;
};

// console.log(calc(1, 2, 3));
// console.log(calc(1, 2));

const paginateUsers = (
  users: User[],
  page: number = 1,
  perPage: number = 10
): User[] => {
  const start = (page - 1) * perPage;
  return users.slice(start, start + perPage);
};

const allUsers: User[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  role: 'viewer',
}));

// console.log(paginateUsers(allUsers)); // ✅ сторінка 1, по 10
// console.log(paginateUsers(allUsers, 2)); // ✅ сторінка 2, по 10
// console.log(paginateUsers(allUsers, 5, 5)); // ✅ сторінка 1, по 5
// console.log(paginateUsers(allUsers, undefined, 5)); // ✅ сторінка 1, по 5

// **ВИСНОВКИ (Сигнатура функції)**
/*
1. Сигнатура функції описує типи параметрів і тип повернення.
2. TypeScript перевіряє відповідність типів при виклику.
3. Неявний тип повернення — через Type Inference, явний — для складної логіки.
4. Необовʼязкові параметри (?) завжди після обовʼязкових, значення — undefined.
5. Default-параметри підставляють значення якщо аргумент не передано.
6. Різниця: ? дає undefined, default дає конкретне значення.
*/

// ===================================================================
// **Функції, що нічого не повертають**
// ===================================================================

// **1. Функції, що нічого не повертають**

/*
void — тип повернення для функцій які виконують дію,
але не повертають корисного результату.
*/

// ✅ void — виконує дію, результат не потрібен
const updateOrderStatus = (order: Order, status: OrderStatus): void => {
  order.status = status;
  console.log(`Order #${order.id} → ${status}`);
};

const notifyUser = (userId: number, message: string): void => {
  console.log(`Notify user ${userId}: ${message}`);
};

const renderOrderList = (orders: Order[]): void => {
  orders.forEach((o) => console.log(`#${o.id} [${o.status}] — ${o.total} грн`));
};

const order: Order = { id: 1, status: 'pending', total: 5000 };

// updateOrderStatus(order, 'processing'); // ✅
// notifyUser(42, 'Ваше замовлення відправлено'); // ✅
// renderOrderList([order]); // ✅

// ✅ void як тип колбека
const processOrders = (
  orders: Order[],
  callback: (order: Order) => void
): void => {
  orders.forEach(callback);
};

// processOrders([order], (o) => updateOrderStatus(o, 'shipped')); // ✅

// **2. Відмінність від undefined**

/*
void — функція нічого не повертає, результат не можна використати.
undefined — функція явно повертає undefined, це конкретне значення.
*/

// ✅ void — результат не використовується
const logAction = (action: string): void => {
  console.log(`[LOG] ${action}`);
};

// const logged = logAction('login');
// console.log(logged.toString()); // ❌ ПОМИЛКА: void не можна використати

// ✅ undefined — результат можна перевірити
const findOrder = (orders: Order[], id: number): Order | undefined => {
  return orders.find((o) => o.id === id);
};

const found = findOrder([order], 1);

if (found !== undefined) {
  //   console.log(found.status); // ✅ TypeScript знає що це Order
}

// ✅ Функція з явним return undefined — відрізняється від void
const tryGetDiscount = (total: number): number | undefined => {
  if (total >= 1000) return total * 0.1;
  return undefined; // явно — знижки немає
};

const discount = tryGetDiscount(500);
if (discount !== undefined) {
  console.log(`Знижка: ${discount} грн`); // ✅
}

/*
Коли що використовувати:
✅ void   — функція виконує дію (лог, запис, рендер, відправка)
✅ undefined — функція шукає або обчислює, але може не знайти / не повернути
*/

// **ВИСНОВКИ (Функції що нічого не повертають)**
/*
1. void — функція виконує side effect, результат не використовується.
2. undefined — конкретне значення, яке можна перевірити і використати.
3. TypeScript не дозволяє використовувати результат void-функції.
4. void типовий для: логування, запису, рендеру, колбеків.
5. undefined типовий для: пошуку, обчислень які можуть не дати результату. */

// ===================================================================
// **Функції як типи**
// ===================================================================

// **1. Оголошення функції у змінній**

/*
Функцію можна зберігати у змінній — вона отримує тип автоматично.
TypeScript виводить тип параметрів і повернення через Type Inference.
*/

// TypeScript визначає тип: (price: number, qty: number) => number
const calcSubtotal = (price: number, qty: number) => price * qty;

// TypeScript визначає тип: (user: User) => string
const formatUser = (user: User) => `[${user.role}] ${user.name}`;

// ✅ Змінну з функцією можна передавати як аргумент
const applyToOrders = (orders: Order[], fn: (order: Order) => string) => {
  return orders.map(fn);
};

const result3 = applyToOrders(
  [{ id: 1, status: 'pending', total: 5000 }],
  (o) => `#${o.id}: ${o.total} грн`
); // ✅

// console.log(result3);

// **2. Використання type для функцій**

/*
type дозволяє описати сигнатуру функції і повторно використовувати її.
Синтаксис: type Name = (param: type) => returnType
*/

type PriceFormatter = (price: number) => string;
type StatusFormatter = (status: OrderStatus) => string;
type OrderPredicate = (order: Order) => boolean;
type UserPredicate = (user: User) => boolean;

// ✅ Використання alias
const formatPrice: PriceFormatter = (price) => `${price} грн`;
const formatStatus: StatusFormatter = (status) => status.toUpperCase();

// console.log(formatPrice(5000)); // "5000 грн"
// console.log(formatStatus('pending')); // "PENDING"

// ✅ Predicate — функція що повертає boolean
const isExpensive: OrderPredicate = (order) => order.total > 10000;
const isAdmin: UserPredicate = (user) => user.role === 'admin';

const expensiveOrders = [order].filter(isExpensive); // ✅
const activeUsers = allUsers.filter(isAdmin); // ✅

// ✅ type функції у полі обʼєкта
interface OrderHandler {
  onSuccess: (order: Order) => void;
  onError: (message: string) => void;
  validate: (order: Order) => boolean;
}

const handler: OrderHandler = {
  onSuccess: (order) => console.log(`Order #${order.id} processed`),
  onError: (message) => console.error(`Error: ${message}`),
  validate: (order) => order.total > 0 && order.status !== 'cancelled',
};

// **3. Функції що нічого не повертають як тип**

/*
void як тип функції — описує колбеки і обробники подій
які виконують дію але не повертають результат.
*/

type EventHandler = (event: string, payload: unknown) => void;
type Logger = (level: LogLevel, message: string) => void;

// ✅ EventHandler
const handleEvent: EventHandler = (event, payload) => {
  console.log(`Event: ${event}`, payload);
};

// ✅ Logger
const logger: Logger = (level, message) => {
  console.log(`[${level.toUpperCase()}] ${message}`);
};

// **ВИСНОВКИ (Функції як типи)**
/*
1. Функція у змінній отримує тип автоматично через Type Inference.
2. type дозволяє описати сигнатуру функції і повторно використовувати її.
3. Типові alias для функцій: Formatter, Predicate, Transform, Handler.
4. void як тип функції описує колбеки і обробники що не повертають результат.
5. Функції-типи у полях обʼєктів — стандарт для конфігів і обробників подій.
*/

// **1. Callback (колбек)**

/*
Синтаксис: (callback: (param: type) => returnType) => void
Колбек описується як тип параметра — так само як number або string.
*/

type onError = (lang: 'ua' | 'en') => void;

const processOrder = (
  order: Order,
  location: 'Ukraine' | 'Others',
  onError: onError
) => {
  // Callback
  if (!order.id) {
    if (location === 'Ukraine') {
      onError('ua');
    } else {
      onError('en');
    }
    return;
  }
  order.status = 'processing';
};

const callbacks: onError = (lang: 'ua' | 'en') => {
  if (lang === 'ua') {
    console.log('Помилка: не знайшов це замовлення');
  } else {
    console.log('Error: order not found');
  }
};

processOrder(order, 'Ukraine', callbacks);

// ✅ Колбек що повертає значення
const findUser = (
  users: User[],
  predicate: (user: User) => boolean
): User | undefined => {
  return users.find(predicate);
};

const users: User[] = [
  { id: 1, name: 'Ivan', role: 'admin' },
  { id: 2, name: 'Olena', role: 'editor' },
];

findUser(users, (u) => u.role === 'admin'); // ✅ { id: 1, name: "Ivan", role: "admin" }
// findUser(users, (u) => u.age > 18);       // ❌ ПОМИЛКА: age не існує у User

// **2. Колбеки з кількома параметрами**

/*
Колбек може приймати кілька параметрів — типізуємо кожен окремо.
Типова ситуація: index, key, додатковий контекст.
*/

// ✅ Колбек з двома параметрами: елемент + індекс
const renderOrders = (
  orders: Order[],
  render: (order: Order, index: number) => string
): string[] => {
  return orders.map(render);
};

renderOrders(
  [{ id: 1, status: 'pending', total: 3000 }],
  (order, index) => `${index + 1}. #${order.id} — ${order.total} грн`
); // ✅

// ✅ Колбек з трьома параметрами: поточний, попередній, результат
const buildOrderSummary = (
  orders: Order[],
  reducer: (acc: number, order: Order, index: number) => number,
  initial: number
): number => {
  return orders.reduce(reducer, initial);
};

buildOrderSummary(
  [
    { id: 1, status: 'shipped', total: 2000 },
    { id: 2, status: 'pending', total: 3000 },
  ],
  (acc, order, index) => {
    console.log(`[${index}] acc: ${acc}`);
    return acc + order.total;
  },
  0
); // ✅ 5000

// ✅ Колбек з параметром-об'єктом
const onOrderEvent = (
  event: 'created' | 'updated' | 'cancelled',
  handler: (event: 'created' | 'updated' | 'cancelled', order: Order) => void
): void => {
  const mockOrder: Order = { id: 99, status: 'pending', total: 1000 };
  handler(event, mockOrder);
};

onOrderEvent('created', (event, order) => {
  console.log(`Event: ${event}, Order: #${order.id}`);
}); // ✅

// **3. Колбеки як типи**

/*
Якщо один і той самий тип колбека використовується в кількох місцях —
виносимо його у type alias.
*/

type OrderCallback = (order: Order) => void;
// type OrderPredicate = (order: Order) => boolean;
type OrderReducer = (acc: number, order: Order) => number;
type UserCallback = (user: User) => void;

// ✅ Повторне використання alias
const onSuccess: OrderCallback = (order) =>
  console.log(`✅ #${order.id} оброблено`);
const onCancel: OrderCallback = (order) =>
  console.log(`❌ #${order.id} скасовано`);

// const isExpensive: OrderPredicate = (order) => order.total > 10000;
const isPending: OrderPredicate = (order) => order.status === 'pending';

const sumTotal: OrderReducer = (acc, order) => acc + order.total;

// ✅ Функції що приймають alias замість inline-типу
const filterOrders = (orders: Order[], predicate: OrderPredicate): Order[] => {
  return orders.filter(predicate);
};

const reduceOrders = (
  orders: Order[],
  reducer: OrderReducer,
  initial: number
): number => {
  return orders.reduce(reducer, initial);
};

const orders: Order[] = [
  { id: 1, status: 'pending', total: 3000 },
  { id: 2, status: 'shipped', total: 12000 },
];

filterOrders(orders, isPending); // ✅ [{ id: 1, ... }]
filterOrders(orders, isExpensive); // ✅ [{ id: 2, ... }]
reduceOrders(orders, sumTotal, 0); // ✅ 15000

// ✅ Об'єкт з колбеками як alias
type OrderEventHandlers = {
  onSuccess: OrderCallback;
  onError: (message: string) => void;
  shouldProcess: OrderPredicate;
};

const handlers: OrderEventHandlers = {
  onSuccess,
  onError: (message) => console.error(`Error: ${message}`),
  shouldProcess: (order) => order.status === 'pending' && order.total > 0,
};

handlers.onSuccess(orders[0]); // ✅
handlers.shouldProcess(orders[1]); // ✅ false

// **ВИСНОВКИ (Колбеки)**
/*
1. Колбек — функція-аргумент, типізується прямо у сигнатурі параметра.
2. Синтаксис: callback: (param: type) => returnType
3. TypeScript перевіряє типи параметрів колбека при передачі.
4. Колбек може приймати кілька параметрів — типізуємо кожен окремо.
5. Якщо тип колбека повторюється — виносимо у type alias.
6. Типові alias: Callback, Predicate, Reducer, Handler.
*/
