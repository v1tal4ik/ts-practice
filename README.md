# 06. Type Narrowing — TypeScript

## Зміст

1. [Що таке Type Narrowing](#1-що-таке-type-narrowing)
2. [Оператор typeof](#2-оператор-typeof)
3. [Оператор in](#3-оператор-in)
4. [Оператор instanceof](#4-оператор-instanceof)
5. [Перевірка на null та undefined](#5-перевірка-на-null-та-undefined)
6. [Власні Type Guards](#6-власні-type-guards)

---

## 1. Що таке Type Narrowing

Type narrowing — звуження union типу до конкретного у певній гілці коду. TypeScript аналізує умови і автоматично уточнює тип всередині блоку.

```ts
// ❌ Без narrowing — TypeScript не дозволяє специфічні методи
const formatId = (id: number | string): string => {
  // id.toUpperCase(); // ❌ toUpperCase не існує у number
  // id.toFixed(2);    // ❌ toFixed не існує у string
};

// ✅ З narrowing — TypeScript знає точний тип у кожній гілці
const formatIdSafe = (id: number | string): string => {
  if (typeof id === 'string') return id.toUpperCase(); // ✅ string
  return id.toFixed(0); // ✅ number
};

// ✅ Early return патерн — звужуємо null на початку
const processOrder = (order: Order | null): string => {
  if (!order) return 'Замовлення відсутнє';
  return `Замовлення #${order.id} на ${order.total} грн`; // ✅ Order
};
```

**Як TypeScript виконує narrowing:**

1. Бачить union тип: `Order | null`
2. Зустрічає умову: `if (!order)`
3. У гілці `true` — звужує до `null/undefined`
4. Після early return — звужує до `Order`
5. Після блоку — тип знову `Order | null`

**Висновки:**
| # | Теза |
|---|---|
| 1 | Type narrowing — звуження union типу до конкретного у певній гілці |
| 2 | TypeScript автоматично уточнює тип після перевірки умовою |
| 3 | Без narrowing TypeScript забороняє виклик методів специфічних для одного типу |
| 4 | `typeof` — narrowing для примітивів: `string`, `number`, `boolean` |
| 5 | Перевірка на `null`/`undefined` — звужує nullable типи |
| 6 | Early return — звужуємо небажані випадки на початку |
| 7 | Кожна гілка `if/else` отримує свій звужений тип незалежно |
| 8 | Після блоку умови — тип повертається до вихідного union |

---

## 2. Оператор typeof

`typeof` у narrowing — JS-оператор що повертає рядок з назвою типу. Не плутати з `typeof` на рівні типів.

```ts
// ✅ Narrowing для трьох примітивних типів
const formatValue = (value: string | number | boolean): string => {
  if (typeof value === 'string') return value.trim();
  if (typeof value === 'number') return value.toFixed(2);
  return value ? 'так' : 'ні'; // ✅ TypeScript звузив до boolean
};

// ✅ typeof з undefined
const getDiscount = (discount: number | undefined): number => {
  if (typeof discount === 'undefined') return 0;
  return discount; // ✅ number
};

// ❌ typeof не розрізняє null від object
const processData = (data: Order | null): string => {
  if (typeof data === 'object') {
    // data — Order | null, не тільки Order — небезпечно
  }
  if (data === null) return 'немає даних'; // ✅ перевіряти null явно
  return `Order #${data.id}`; // ✅ Order
};

// ✅ typeof з function
const execute = (action: string | (() => void)): void => {
  if (typeof action === 'function') {
    action();
    return;
  }
  console.log(action); // ✅ string
};
```

| `typeof`    | результат                 |
| ----------- | ------------------------- |
| `"str"`     | `"string"`                |
| `42`        | `"number"`                |
| `true`      | `"boolean"`               |
| `undefined` | `"undefined"`             |
| `() => {}`  | `"function"`              |
| `null`      | `"object"` ← баг JS       |
| `{}` / `[]` | `"object"` ← не розрізняє |

**Висновки:**
| # | Теза |
|---|---|
| 1 | `typeof` у narrowing — JS-оператор що повертає рядок з назвою типу |
| 2 | Працює для примітивів: `string`, `number`, `boolean`, `undefined`, `function` |
| 3 | `typeof null === "object"` — баг JS, для `null` перевіряти явно: `value === null` |
| 4 | `typeof` не розрізняє масиви від об'єктів — обидва `"object"` |
| 5 | Для об'єктів і класів — використовувати `instanceof` або `in` |

---

## 3. Оператор in

`in` — перевірка наявності поля в об'єкті. Синтаксис: `"field" in object`. Використовується коли типи розрізняються за наявністю поля.

```ts
type Admin = { id: number; name: string; permissions: string[] };
type RegularUser = {
  id: number;
  name: string;
  subscriptionPlan: 'free' | 'pro';
};

// ✅ in narrowing — розрізняємо за унікальним полем
const describeAccount = (account: Admin | RegularUser): string => {
  if ('permissions' in account) {
    return `Адмін ${account.name}, прав: ${account.permissions.length}`; // ✅ Admin
  }
  return `Користувач ${account.name}, план: ${account.subscriptionPlan}`; // ✅ RegularUser
};

// ✅ Union з трьох типів — послідовне звуження
type PaymentMethod = Card | BankTransfer | CryptoWallet;

const describePayment = (method: PaymentMethod): string => {
  if ('cardNumber' in method)
    return `Картка: **** ${method.cardNumber.slice(-4)}`; // ✅ Card
  if ('iban' in method) return `Переказ: ${method.bankName}`; // ✅ BankTransfer
  return `Крипто: ${method.currency}`; // ✅ CryptoWallet
};
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `in` перевіряє наявність поля: `"field" in object` |
| 2 | Після перевірки TypeScript звужує union до типів де поле існує |
| 3 | Для union з трьох типів — послідовні перевірки, залишок звужується автоматично |
| 4 | Поле для перевірки має бути унікальним для типу |
| 5 | `in` не перевіряє значення поля — тільки його наявність |

---

## 4. Оператор instanceof

`instanceof` — перевірка чи є об'єкт екземпляром класу. Працює тільки з класами, не з `type`/`interface`.

```ts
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

// ✅ instanceof narrowing
const handleError = (
  error: ApiError | ValidationError | NetworkError
): string => {
  if (error instanceof ApiError)
    return `API ${error.statusCode}: ${error.message}`;
  if (error instanceof ValidationError)
    return `Поле "${error.field}": ${error.message}`;
  return `Мережа: ${error.message}, повтор через ${error.retryAfter}с`; // ✅ NetworkError
};

// ✅ Типовий патерн — instanceof у catch
try {
  // ...
} catch (error) {
  if (error instanceof ApiError) {
    console.log(error.statusCode);
    return;
  }
  if (error instanceof NetworkError) {
    console.log(error.retryAfter);
    return;
  }
  console.log('Невідома помилка'); // залишок — unknown
}
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `instanceof` перевіряє чи є об'єкт екземпляром класу |
| 2 | Працює тільки з класами — не з `type` або `interface` |
| 3 | Після `instanceof` TypeScript звужує union до конкретного класу |
| 4 | Типовий патерн — `instanceof` у `catch` для розрізнення типів помилок |
| 5 | Для plain objects — використовувати `in` або type guards |

---

## 5. Перевірка на null та undefined

### strictNullChecks

Вмикається у `tsconfig.json`. Без нього `null` і `undefined` сумісні з будь-яким типом.

```json
// Спосіб 1: через strict (рекомендовано)
// вмикає: strictNullChecks, strictFunctionTypes, noImplicitAny та інші
{ "compilerOptions": { "strict": true } }

// Спосіб 2: тільки strictNullChecks
{ "compilerOptions": { "strictNullChecks": true } }
```

> Поточний `tsconfig.json` проекту не має `strict` — рекомендується додати.

```ts
// ❌ Без strictNullChecks
const user: User = null; // TypeScript мовчить — небезпечно

// ✅ З strictNullChecks
const user: User = null; // ❌ ПОМИЛКА: null не є User
const user: User | null = null; // ✅ явно дозволяємо null
```

### Перевірка через if

```ts
const getOrderTotal = (order: Order | null): number => {
  if (order === null) return 0;
  return order.total; // ✅ Order
};

const formatUserName = (user: User | null | undefined): string => {
  if (!user) return 'Гість'; // звужує null і undefined одночасно
  return user.name; // ✅ User
};
```

### Оператор ?.

```ts
// ❌ Без ?. — RuntimeError
// order.customer.name; // TypeError якщо customer відсутній

// ✅ З ?. — повертає undefined замість помилки
order.customer?.name;
order.customer?.contacts?.email;
order.customer?.contacts?.phone;

users?.find((u) => u.id === 1); // ✅ якщо users — null
```

### Оператор ??

```ts
// ?? vs || — ключова різниця
const discount = 0;
discount || 10; // 10 — бо 0 є falsy для ||
discount ?? 10; // 0  — бо 0 не є null/undefined для ??

// ✅ ?? для значень за замовчуванням
const getPageSize = (size: number | null | undefined): number => size ?? 10;
getPageSize(0); // ✅ 0  — не замінюється
getPageSize(null); // ✅ 10

// ✅ ?. і ?? разом
order.customer?.contacts?.email ?? 'email не вказано';
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `strict: true` у `tsconfig.json` вмикає `strictNullChecks` та інші прапори |
| 2 | `strictNullChecks` змушує явно обробляти `null` і `undefined` |
| 3 | `!value` — звужує `null` і `undefined` одночасно |
| 4 | `?.` — безпечний доступ: повертає `undefined` замість RuntimeError |
| 5 | `?.` працює для полів, методів і індексів |
| 6 | `??` — повертає правий операнд тільки якщо лівий є `null` або `undefined` |
| 7 | `??` ≠ `\|\|` : `\|\|` спрацьовує на будь-яке falsy (`0`, `""`, `false`) |
| 8 | `?.` і `??` разом — стандартний патерн для безпечного доступу з fallback |

---

## 6. Власні Type Guards

Type Guard — функція з поверненням `value is Type`. Після виклику TypeScript звужує тип у гілці де guard повернув `true`.

```ts
// ❌ Звичайна boolean — TypeScript не звужує тип
const checkIsUser = (value: unknown): boolean =>
  typeof value === 'object' && value !== null && 'name' in value;

if (checkIsUser(maybeUser)) {
  // maybeUser.name; // ❌ TypeScript досі бачить unknown
}

// ✅ Type Guard — TypeScript звужує тип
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
  console.log(maybeUser.name); // ✅ User
}

// ✅ Обробка відповіді API
const isOrder = (value: unknown): value is Order =>
  typeof value === 'object' &&
  value !== null &&
  'id' in value &&
  'status' in value &&
  'total' in value;

const handleApiResponse = (response: unknown): string => {
  if (isOrder(response)) return `Замовлення #${response.id}`; // ✅ Order
  if (isApiError(response)) return `Помилка ${response.code}`; // ✅ ApiError
  return 'Невідома відповідь';
};

// ✅ Type Guard у filter — TypeScript виводить Order[]
const orders = responses.filter(isOrder);
console.log(orders.map((o) => o.total)); // ✅ [3000, 7000]
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Type Guard — функція з поверненням `value is Type` замість `boolean` |
| 2 | Після виклику TypeScript звужує тип у гілці де guard повернув `true` |
| 3 | Звичайна `boolean` функція не звужує тип |
| 4 | Типовий патерн: `typeof === "object"` + `!== null` + `"field" in value` |
| 5 | Корисні для даних з API, форм, `unknown` джерел |
| 6 | Працюють у `filter` — TypeScript виводить точний тип масиву |
| 7 | Безпечніша альтернатива `as`-касту |
