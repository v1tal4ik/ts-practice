// ===================================================================
// **Type narrowing (звуження типів)**
// ===================================================================

import type { Order, User } from './types';

/*
Type narrowing — процес звуження широкого типу до конкретнішого у певній гілці коду.
TypeScript аналізує умови і автоматично уточнює тип всередині блоку.
Без narrowing TypeScript не дозволяє викликати методи специфічні для одного з типів union.
*/

// **1. Що таке Type narrowing**

/*
Коли змінна має union тип — TypeScript не знає який саме тип зараз.
Після перевірки умовою TypeScript звужує тип до конкретного — це і є narrowing.
Кожна гілка if/else отримує свій звужений тип.
*/

const formatId = (id?: number | string | null): string => {
  if (!id) return 'Id not recevied';

  if (typeof id === 'string') {
    // ts розуміє що це рядок
    return id.toUpperCase();
  }

  if (typeof id === 'number') {
    return id.toFixed(2);
  }
  return '';
};

// console.log(formatId('fjvnfnvjf'));
// console.log(formatId(100));
// console.log(formatId());

const getOrderId = (order: Order | null): string => {
  if (!order) return '';

  if (typeof order.id === 'string') return order.id.toLowerCase();

  if (typeof order.id === 'number') return order.id.toFixed();

  return '';
};

const res = getOrderId({ id: 100, status: 'pending', total: 1000 });

// console.log(res);

/*
Як TypeScript виконує narrowing:
1. Бачить union тип: Order | null
2. Зустрічає умову: if (!order)
3. У гілці true — звужує до null/undefined
4. Після early return — звужує до Order
5. Після блоку — тип знову Order | null
*/

// **ВИСНОВКИ (Type narrowing)**
/*
1. Type narrowing — звуження union типу до конкретного у певній гілці коду.
2. TypeScript автоматично уточнює тип після перевірки умовою.
3. Без narrowing TypeScript забороняє виклик методів специфічних для одного типу.
4. typeof — narrowing для примітивів: string, number, boolean.
5. Перевірка на null/undefined — звужує nullable типи.
6. Early return — зручний патерн: звужуємо небажані випадки на початку.
7. Кожна гілка if/else отримує свій звужений тип незалежно.
8. Після блоку умови — тип повертається до вихідного union.
*/

// ===================================================================
// **Оператор typeof (звуження типів)**
// ===================================================================

/*
typeof у контексті narrowing — перевірка типу змінної у рантаймі.
Не плутати з typeof на рівні типів (витягування типу зі змінної).
Тут typeof — це JS-оператор що повертає рядок: "string", "number", "boolean", "undefined", "object", "function".
*/

// ❌ typeof не розрізняє null від object

const processData = (data: Order | null): string => {
  // неправильно
  // if (typeof data === 'object') {
  //   return `Order #${data.id}`;
  // }

  if (!data || !data.id || data.id === null) return 'not found';

  return `Order #${data.id}`;
};

// console.log(processData({ id: 100, status: 'pending', total: 1000 }));
// console.log(processData({}));
// console.log(processData({ id: 'kfjnvfk', status: 'pending', total: 1000 }));

/*
Що typeof повертає:
typeof "str"       → "string"
typeof 42          → "number"
typeof true        → "boolean"
typeof undefined   → "undefined"
typeof () => {}    → "function"
typeof null        → "object"  ← баг JS, не використовувати для перевірки null
typeof {}          → "object"  ← не розрізняє об'єкти від null
typeof []          → "object"  ← не розрізняє масиви від об'єктів
*/

// **ВИСНОВКИ (Оператор typeof — звуження типів)**
/*
1. typeof у narrowing — JS-оператор що повертає рядок з назвою типу.
2. Працює для примітивів: string, number, boolean, undefined, function.
3. typeof null === "object" — баг JS, для null перевіряти явно: value === null.
4. typeof не розрізняє масиви від об'єктів — обидва повертають "object".
5. Після typeof перевірки TypeScript автоматично звужує тип у гілці.
6. Для об'єктів і класів — використовувати instanceof або in (наступні теми).
*/

// ===================================================================
// **Оператор in**
// ===================================================================

/*
in — перевірка наявності поля в об'єкті у рантаймі.
Синтаксис: "fieldName" in object
Використовується для narrowing коли типи розрізняються за наявністю поля.
*/

// **1. Приклад: користувач або адміністратор**

type Admin = {
  id: number;
  name: string;
  permissions: string[];
};

type RegularUser = {
  id: number;
  name: string;
  subscriptionPlan: 'free' | 'pro' | 'enterprice';
};

const describeAccount = (account: Admin | RegularUser): string => {
  if ('permissions' in account) {
    // ✅ TypeScript знає: тут account — Admin
    return `Адмін ${account.name}, прав: ${account.permissions.length}`;
  }
  // ✅ TypeScript знає: тут account — RegularUser
  return `Користувач ${account.name}, план: ${account.subscriptionPlan}`;
};

// console.log(
//   describeAccount({
//     id: 101,
//     name: 'Ivan',
//     permissions: ['edit', 'delete', 'view'],
//   })
// );
// console.log(
//   describeAccount({
//     id: 102,
//     name: 'Vasyl',
//     subscriptionPlan: 'free',
//   })
// );

// ✅ Послідовне звуження через in

type Card = {
  id: number;
  cardNumber: string;
  expiryDate: string;
};

type BankTransfer = {
  id: number;
  iban: string;
  bankName: string;
};

type CryptoWallet = {
  id: number;
  walletAddress: string;
  currency: 'BTC' | 'ETH' | 'USDT';
};

type PaymentMethod = Card | BankTransfer | CryptoWallet;

const describePayment = (method: PaymentMethod): string => {
  if ('cardNumber' in method) {
    // ✅ TypeScript знає: тут method — Card
    return `Картка: **** ${method.cardNumber.slice(-4)}, до ${method.expiryDate}`;
  }

  if ('iban' in method) {
    // ✅ TypeScript знає: тут method — BankTransfer
    return `Переказ: ${method.bankName}, IBAN: ${method.iban}`;
  }
  // ✅ TypeScript знає: тут method — CryptoWallet
  return `Крипто: ${method.currency}, гаманець: ${method.walletAddress}`;
};

// console.log(
//   describePayment({
//     id: 1,
//     cardNumber: '4111111111111111',
//     expiryDate: '12/26',
//   })
// );
// console.log(
//   describePayment({ id: 2, iban: 'UA123456789', bankName: 'ПриватБанк' })
// );
// console.log(
//   describePayment({ id: 3, walletAddress: '0xABC123', currency: 'ETH' })
// );

// **ВИСНОВКИ (Оператор in)**
/*
1. in перевіряє наявність поля в об'єкті: "field" in object.
2. Використовується для narrowing коли типи розрізняються за унікальними полями.
3. Після "field" in object TypeScript звужує union до типів де це поле існує.
4. Для union з трьох типів — послідовні перевірки, TypeScript звужує залишок автоматично.
5. Поле для перевірки має бути унікальним для типу — інакше narrowing не спрацює точно.
6. in не перевіряє значення поля — тільки його наявність.
*/

// ===================================================================
// **Оператор instanceof**
// ===================================================================

/*
instanceof — перевірка чи є об'єкт екземпляром певного класу.
Синтаксис: object instanceof ClassName
Використовується для narrowing коли типи — це класи, а не plain objects.
*/

class ApiError {
  constructor(
    public statusCode: number,
    public message: string
  ) {}
}

class ValidationError {
  constructor(
    public field: string,
    public message: string
  ) {}
}

class NetworkError {
  constructor(
    public message: string,
    public retryAfter: number
  ) {}
}

type Error = ApiError | ValidationError | NetworkError;

// ✅ instanceof narrowing — розрізняємо типи помилок

const handleError = (error: Error): string => {
  if (error instanceof ApiError) {
    // ✅ TypeScript знає: тут error — ApiError
    return `API помилка ${error.statusCode}: ${error.message}`;
  }

  if (error instanceof ValidationError) {
    // ✅ TypeScript знає: тут error — ValidationError
    return `Поле "${error.field}": ${error.message}`;
  }

  // ✅ TypeScript знає: тут error — NetworkError
  return `Мережева помилка: ${error.message}, повтор через ${error.retryAfter}с`;
};

const apiErrorInstance = new ApiError(404, 'Not Found');
const validatorErrorInstance = new ValidationError('email', 'невірний формат');
const networkErrorInstance = new NetworkError('timeout', 5);

// console.log(handleError(networkErrorInstance));

// **ВИСНОВКИ (Оператор instanceof)**
/*
1. instanceof перевіряє чи є об'єкт екземпляром класу: object instanceof ClassName.
2. Працює тільки з класами — не з type або interface.
3. Після instanceof TypeScript звужує union до конкретного класу.
4. Для union з кількох класів — послідовні перевірки, залишок звужується автоматично.
5. Типовий патерн — instanceof у catch блоці для розрізнення типів помилок.
6. Для plain objects (type/interface) — використовувати in або type guards.
*/

// ===================================================================
// **Перевірка на null та undefined**
// ===================================================================

/*
null і undefined — найчастіші причини RuntimeError.
TypeScript з strictNullChecks змушує явно обробляти ці випадки.
Три інструменти: if-перевірка, ?. (optional chaining), ?? (nullish coalescing).
*/

// **0. strictNullChecks — де і як конфігурувати**

/*
strictNullChecks вмикається у tsconfig.json.
Без нього null і undefined сумісні з будь-яким типом — TypeScript не попереджає.
З ним — null і undefined є окремими типами, треба явно обробляти.
*/

// tsconfig.json — два способи увімкнути:

// Спосіб 1: через strict (рекомендовано)
// strict: true вмикає групу прапорів одразу:
// strictNullChecks, strictFunctionTypes, strictBindCallApply,
// strictPropertyInitialization, noImplicitAny, noImplicitThis
/*
{
  "compilerOptions": {
    "strict": true
  }
}
*/

// Спосіб 2: явно тільки strictNullChecks
/*
{
  "compilerOptions": {
    "strictNullChecks": true
  }
}
*/

// ❌ Без strictNullChecks — TypeScript не бачить проблеми
// const user: User = null;    // ✅ TypeScript мовчить — небезпечно
// const name: string = null;  // ✅ TypeScript мовчить — небезпечно

// ✅ З strictNullChecks — TypeScript вимагає явної обробки
// const user: User = null;    // ❌ ПОМИЛКА: null не є User
// const user: User | null = null; // ✅ явно дозволяємо null

// **1. Перевірка через if**

type UserProfile = {
  id: number;
  name: string;
  address?: {
    city: string;
    street: string;
  };
};

// ✅ Перевірка на null
const getOrderTotal = (order: Order | null): number => {
  if (order === null) return 0;
  return order.total; // ✅ тут order — Order
};

// ✅ Перевірка на undefined — опціональне поле
const getUserCity = (user: UserProfile): string => {
  if (user.address === undefined) return 'Місто не вказано';
  return user.address.city; // ✅ тут address — { city, street }
};
// ✅ Перевірка через truthy — скорочений запис
const formatUserName = (user: User | null | undefined): string => {
  if (!user) return 'Гість'; // звужує null і undefined одночасно
  return user.name; // ✅ тут user — User
};

// / **3. Оператор об'єднання з null ??**

/*
?? — повертає праве значення якщо ліве є null або undefined.
Відрізняється від || : || спрацьовує на будь-яке falsy (0, "", false).
?? спрацьовує тільки на null і undefined.
*/

// ✅ ?? vs || — різниця
const discount = 0;
// console.log(discount || 10); // 10 — бо 0 є falsy для ||
// console.log(discount ?? 10); // 0  — бо 0 не є null/undefined для ??

const name = '';
// console.log(name || 'Гість'); // "Гість" — бо "" є falsy
// console.log(name ?? 'Гість'); // ""      — бо "" не є null/undefined

// ✅ ?? для значень за замовчуванням
const getPageSize = (size: number | null | undefined): number => size ?? 10;

getPageSize(20); // ✅ 20
getPageSize(0); // ✅ 0  — не замінюється на 10
getPageSize(null); // ✅ 10
getPageSize(undefined); // ✅ 10

// ✅ ?. і ?? разом — безпечний доступ з fallback
const getCustomerEmail = (order: Order): string => {
  return order.customer?.contacts?.email ?? 'email не вказано';
};

const order: Order = { id: 1, status: 'pending', total: 5000 };

// console.log(getCustomerEmail(order)); // ✅ "email не вказано"

const orderWithCustomer: Order = {
  id: 2,
  status: 'shipped',
  total: 3000,
  customer: { name: 'Ivan', contacts: { email: 'ivan@example.com' } },
};
console.log(getCustomerEmail(orderWithCustomer)); // ✅ "ivan@example.com"

// **ВИСНОВКИ (Перевірка на null та undefined)**
/*
1. strictNullChecks змушує явно обробляти null і undefined.
2. if-перевірка — звужує nullable тип, TypeScript знає точний тип після перевірки.
3. !value — звужує null і undefined одночасно (truthy перевірка).
4. ?. — безпечний доступ: повертає undefined замість RuntimeError.
5. ?. працює для полів, методів і індексів: obj?.field, obj?.method(), arr?.[i].
6. ?? — повертає правий операнд тільки якщо лівий є null або undefined.
7. ?? ≠ || : оператор || спрацьовує на будь-яке falsy (0, "", false).
8. ?. і ?? разом — стандартний патерн для безпечного доступу з fallback значенням.
*/

// ===================================================================
// **Власні Type Guards**
// ===================================================================

/*
Type Guard — функція що перевіряє тип у рантаймі і повідомляє TypeScript про результат.
Синтаксис повернення: value is TypeName
Після виклику TypeScript звужує тип у гілці де guard повернув true.
*/

// **1. Синтаксис**

/*
Звичайна функція повертає boolean — TypeScript не знає що саме перевірялось.
Type Guard повертає value is Type — TypeScript звужує тип після перевірки.
*/

// ❌ Звичайна boolean функція — TypeScript не звужує тип
const checkIsUser = (value: unknown): boolean => {
  return typeof value === 'object' && value !== null && 'name' in value;
};

const maybeUser: unknown = { id: 1, name: 'Ivan', role: 'admin' };

if (checkIsUser(maybeUser)) {
  // maybeUser.name; // ❌ ПОМИЛКА: TypeScript досі бачить unknown
}

// ✅ Type Guard — TypeScript звужує тип після перевірки

const isUser = (value: unknown): value is User => {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value &&
    'role' in value
  );
};

if (isUser(maybeUser)) {
  // console.log(maybeUser.name);
  // console.log(maybeUser.role);
}

// **ВИСНОВКИ (Власні Type Guards)**
/*
1. Type Guard — функція з повернення value is Type замість boolean.
2. Після виклику TypeScript звужує тип у гілці де guard повернув true.
3. Звичайна boolean функція не звужує тип — TypeScript не знає що перевірялось.
4. Типовий патерн перевірки: typeof === "object" + !== null + "field" in value.
5. Type Guards корисні для даних з API, форм, unknown джерел.
6. Працюють у filter — TypeScript виводить точний тип масиву після фільтрації.
7. Альтернатива as-касту — безпечніша, бо перевіряє структуру у рантаймі.
*/
