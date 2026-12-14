# 07. Unknown vs Any. Type Assertions — TypeScript

## Зміст

1. [Тип any](#1-тип-any)
2. [Тип unknown](#2-тип-unknown)
3. [Type assertions (as)](#3-type-assertions-as)
4. [Приведення типів у DOM](#4-приведення-типів-у-dom)
5. [Сценарії type assertions](#5-сценарії-type-assertions)

---

## 1. Тип any

`any` вимикає перевірку TypeScript — змінна поводиться як у JavaScript. Є легітимні сценарії, але завжди тимчасово.

```ts
// ✅ any приймає будь-яке значення
let value: any = 42;
value = "рядок";
value = null;

// ❌ any — TypeScript не перевіряє операції
let data: any = "hello";
data.toFixed(2);    // TypeScript мовчить — але RuntimeError у рантаймі
data.nonExistent(); // TypeScript мовчить — але RuntimeError у рантаймі

// ❌ any "заражає" код навколо
const printUserName = (user: any): void => {
  console.log(user.name.toUpperCase()); // TypeScript мовчить
};
printUserName({ id: 2 }); // ❌ RuntimeError: Cannot read properties of undefined

// ❌ any "заражає" результат функції
const parseConfig = (raw: any) => raw.settings; // повертає any
const config = parseConfig({ settings: { timeout: 3000 } });
config.timeout; // TypeScript вважає config: any — перевірок немає

// ✅ unknown — безпечна альтернатива
const processUnknown = (value: unknown): string => {
  if (typeof value === "string") return value;
  if (typeof value === "number") return value.toString();
  return "невідомий тип";
};
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `any` вимикає перевірку TypeScript — змінна поводиться як у JavaScript |
| 2 | `any` сумісний з будь-яким типом у обох напрямках — присвоюється і приймається будь-де |
| 3 | TypeScript не перевіряє операції над `any` — помилки проявляються тільки у рантаймі |
| 4 | `any` "заражає" код навколо: параметри, масиви, результати функцій стають `any` |
| 5 | Легітимні сценарії: міграція JS→TS, бібліотеки без типів, прототипування — завжди тимчасово |
| 6 | Перед `any` — розглянути `unknown`, union типи або Type Guards |
| 7 | Правило: якщо можна уникнути `any` — уникати |

---

## 2. Тип unknown

`unknown` — безпечна альтернатива `any`. Приймає будь-яке значення, але забороняє операції без попередньої перевірки типу.

```ts
// ✅ unknown приймає будь-яке значення
let input: unknown = "hello";
input = 42;
input = null;

// ❌ unknown — TypeScript забороняє операції без перевірки
// input.toUpperCase(); // ❌ ПОМИЛКА: Object is of type 'unknown'
// const n: number = input; // ❌ ПОМИЛКА: Type 'unknown' is not assignable to type 'number'

// ✅ Звуження через typeof
const formatInput = (value: unknown): string => {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(2);
  return "невідомий тип";
};

// ✅ Звуження через instanceof — типовий патерн у catch
const handleError = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  return "невідома помилка";
};

// ❌ any у catch — TypeScript не перевіряє
catch (error: any) {
  console.log(error.statusCode); // TypeScript мовчить — undefined у рантаймі
}

// ✅ unknown у catch — TypeScript вимагає перевірки
catch (error: unknown) {
  if (error instanceof Error) console.log(error.message); // ✅
}

// ✅ Присвоєння: any можна, unknown — ні
const a: any = "hello";
const u: unknown = "hello";
const nameFromAny: string = a;   // ✅ TypeScript мовчить — небезпечно
// const nameFromUnknown: string = u; // ❌ ПОМИЛКА
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `unknown` приймає будь-яке значення — як `any` |
| 2 | TypeScript забороняє операції над `unknown` без попередньої перевірки типу |
| 3 | Щоб використати `unknown` — звузити через `typeof`, `instanceof` або Type Guard |
| 4 | `any` можна присвоїти типізованій змінній — `unknown` не можна без перевірки |
| 5 | `any` дозволяє будь-які операції без перевірки — `unknown` вимагає звуження |
| 6 | `unknown` у `catch` — змушує явно перевіряти тип помилки (з `strict` або `useUnknownInCatchVariables`) |
| 7 | Правило вибору: `unknown` — коли тип невідомий але потрібна безпека. `any` — крайній захід |

---

## 3. Type assertions (as)

Type assertion — явне вказування TypeScript якого типу є значення. Не перетворює значення у рантаймі — тільки повідомляє TypeScript про тип.

```ts
// ✅ Синтаксис as — єдиний актуальний
const raw: unknown = "hello";
const str = raw as string;
str.toUpperCase(); // ✅

// ❌ Старий синтаксис — не використовувати
// const str2 = <string>raw; // не працює у .tsx

// ✅ DOM — розробник знає який елемент
const el = document.getElementById("price");
// el.value; // ❌ HTMLElement не має value

const priceInput = document.getElementById("price") as HTMLInputElement;
priceInput.value; // ✅

// ✅ Звуження union — розробник знає точний тип
const getTracking = (order: PendingOrder | ShippedOrder): string => {
  const shipped = order as ShippedOrder;
  return shipped.trackingCode;
};

// ❌ Неправильний assertion — TypeScript мовчить, рантайм падає
const response: unknown = { id: 1, status: "active" }; // немає name
const user = response as User;
console.log(user.name.toUpperCase()); // ❌ RuntimeError

// ❌ Подвійний assertion — обходить всі перевірки
const fakeUser = (42 as any) as User;
console.log(fakeUser.name); // ❌ RuntimeError

// ✅ Type Guard — безпечна альтернатива assertion
const isUser = (value: unknown): value is User =>
  typeof value === "object" && value !== null && "id" in value && "name" in value;

if (isUser(response)) {
  console.log(response.name.toUpperCase()); // ✅ перевірено у рантаймі
}
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `value as Type` — повідомляє TypeScript про тип без перетворення у рантаймі |
| 2 | `as` — єдиний актуальний синтаксис, `<Type>` застарілий і не працює у `.tsx` |
| 3 | Assertions потрібні коли розробник знає тип точніше ніж TypeScript може вивести |
| 4 | Типові сценарії: DOM API, JSON відомої структури, звуження union |
| 5 | Assertion — обіцянка TypeScript, яку він не перевіряє — помилковий `as` дає хибну впевненість |
| 6 | `as any as Type` — подвійний assertion обходить всі перевірки, завжди небезпечний |
| 7 | Правило: `as` — для звуження відомого типу. Type Guard — для перевірки невідомого |

---

## 4. Приведення типів у DOM

DOM методи повертають широкі типи: `getElementById` → `HTMLElement | null`, `querySelector` → `Element | null`. `as` звужує до конкретного підтипу, але не захищає від `null`.

```ts
// ❌ Без assertion — немає конкретних властивостей
const input = document.getElementById("email");
// input.value; // ❌ HTMLElement не має value

// ✅ as HTMLInputElement — конкретний тип
const emailInput = document.getElementById("email") as HTMLInputElement;
emailInput.value;    // ✅
emailInput.disabled; // ✅

// ✅ querySelector
const form = document.querySelector(".order-form") as HTMLFormElement;
form.submit(); // ✅

// Типові пари:
// getElementById  → as HTMLInputElement, HTMLButtonElement, HTMLSelectElement
// querySelector   → as HTMLFormElement, HTMLImageElement, HTMLAnchorElement

// ❌ as без перевірки на null — небезпечно
const btn = document.getElementById("submit-btn") as HTMLButtonElement;
// btn.click(); // ❌ RuntimeError якщо елемент відсутній

// ✅ Стандартний патерн: as Type | null → if → використання
const submitBtn = document.getElementById("submit-btn") as HTMLButtonElement | null;
if (submitBtn) {
  submitBtn.click();
  submitBtn.disabled = true;
}

// ✅ Повний патерн для форми
const getFormValues = (): { email: string; password: string } | null => {
  const emailEl = document.getElementById("email") as HTMLInputElement | null;
  const passwordEl = document.getElementById("password") as HTMLInputElement | null;
  if (!emailEl || !passwordEl) return null;
  return { email: emailEl.value, password: passwordEl.value };
};
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | DOM методи повертають широкі типи — `HTMLElement`, `Element`, або `null` |
| 2 | `as` звужує до конкретного підтипу: `HTMLInputElement`, `HTMLFormElement` тощо |
| 3 | Конкретні властивості (`value`, `checked`, `src`) доступні тільки після звуження |
| 4 | `as` не захищає від `null` — assertion змінює тип, але не значення |
| 5 | Стандартний патерн: `as HTMLInputElement \| null` → `if` перевірка → використання |
| 6 | `?.` — альтернатива `if`: безпечний доступ без явної перевірки |
| 7 | Якщо кілька елементів — перевіряти всі одразу: `if (!a \|\| !b) return null` |

---

## 5. Сценарії type assertions

Assertion знімає відповідальність з TypeScript і кладе її на розробника. Є безпечні і небезпечні сценарії.

```ts
// ✅ БЕЗПЕЧНО: DOM — розробник знає розмітку
const emailInput = document.getElementById("email") as HTMLInputElement | null;

// ✅ БЕЗПЕЧНО: JSON відомої структури
const order = JSON.parse('{"id":1,"status":"pending","total":5000}') as Order;

// ❌ НЕБЕЗПЕЧНО: assertion на unknown без перевірки
const fromApi: unknown = fetchSomeData();
const user = fromApi as User; // структура не перевірена — може впасти

// ❌ НЕБЕЗПЕЧНО: подвійний assertion
const fakeOrder = (42 as any) as Order; // обходить всі перевірки

// ❌ НЕБЕЗПЕЧНО: звуження до підтипу з відсутніми полями
type AdminUser = User & { permissions: string[] };
const regularUser: User = { id: 1, name: "Ivan", role: "user", status: "active" };
const admin = regularUser as AdminUser;
console.log(admin.permissions.join(", ")); // ❌ RuntimeError: permissions is undefined

// ✅ Type Guard — безпечна альтернатива для unknown
const isOrder = (value: unknown): value is Order =>
  typeof value === "object" && value !== null && "id" in value && "total" in value;

const processApiData = (data: unknown): void => {
  if (!isOrder(data)) return;
  console.log(data.total * 1.2); // ✅ структура гарантована
};
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Безпечний assertion — коли тип відомий з контексту: DOM, JSON відомої структури |
| 2 | Небезпечний assertion — коли тип припускається без перевірки структури |
| 3 | `unknown` без перевірки — assertion не гарантує структуру, Type Guard гарантує |
| 4 | Звуження до підтипу — TypeScript дозволяє `as` до підтипу навіть якщо поля відсутні |
| 5 | `as any as Type` — подвійний assertion обходить всі перевірки, завжди небезпечний |
| 6 | Загальне правило: assertion виправданий коли тип відомий. Якщо є сумніви — Type Guard |
