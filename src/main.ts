import type { User, Order } from './types';
// **1. Що таке any**

/*
any сумісний з будь-яким типом у обох напрямках:
- any можна присвоїти будь-якому типу
- будь-який тип можна присвоїти any
TypeScript не перевіряє звернення до полів, виклики методів, передачу в функції.
*/

let value: any = 42;

// ✅ any приймає будь-яке значення
value = 'stigfngn';
value = true;
value = { id: 2 };
value = null;

// ✅ any — TypeScript не перевіряє операції
let data: any = 45;
// data.toFixed(2);
// data.nonExisten();
// data[0][1][2];

// ===================================================================
// **Чому any небезпечний?**
// ===================================================================

/*
any знімає всі гарантії TypeScript — помилки не виявляються під час компіляції.
Проблема не в самій змінній any, а в тому що вона "заражає" типізований код навколо.
*/

// **1. any "заражає" типізований код**

/*
Якщо any потрапляє у типізовану функцію або об'єкт — TypeScript втрачає інформацію про тип.
Помилки стають непомітними і проявляються тільки у рантаймі.
*/

const printName = (user: any): void => {
  console.log(user.name.toUpperCase());
};

// printName({
//   id: 1,
//   name: 'Ivan',
//   role: 'admin',
// });

// printName({
//   id: 1,
// });
// printName(null);

// ❌ any у масиві — TypeScript не знає тип елементів
const processItems = (items: any[]): number[] => {
  return items.map((item) => item.price * item.qty); // TypeScript мовчить
};

// console.log(processItems([{ price: 100, qty: 2 }])); // ✅ [200]
// console.log(processItems([{ price: 100 }])); // ❌ NaN — qty відсутній, TypeScript не попередив
// processItems([null]); // ❌ RuntimeError

// ===================================================================
// **Коли використовують any?**
// ===================================================================

/*
any — крайній захід, не стандартний інструмент.
Є кілька легітимних сценаріїв де any виправданий — але завжди тимчасово або локально.
*/

// **1. Легітимні сценарії**

/*
Три основні випадки де any прийнятний:
1. Міграція JS → TS: тимчасово, поки не додані типи
2. Сторонні бібліотеки без типів: коли @types/* недоступний
3. Прототипування: швидка перевірка ідеї без повної типізації
*/

// ✅ Сценарій 1: міграція — тимчасовий any поки не написані типи
// Файл перенесено з JS, типи додаються поступово
const legacyCalculate = (a: any, b: any): any => {
  return a + b; // TODO: замінити any на number після міграції
};

// ✅ Сценарій 2: стороння бібліотека без типів
// declare const thirdPartyLib: any; // бібліотека без @types/*
// const result = thirdPartyLib.doSomething(); // any — немає іншого варіанту

// ✅ Сценарій 3: прототипування — швидка перевірка логіки
const mockApiResponse: any = {
  data: [{ id: 1, name: 'Test' }],
  meta: { total: 1 },
};
// Потім замінити на конкретний тип після уточнення структури API

// **2. Альтернативи any**

/*
Перед тим як використати any — розглянути альтернативи:
- unknown: безпечна альтернатива, вимагає перевірки перед використанням
- union типи: якщо відомий набір можливих типів
- Type Guards: для перевірки структури у рантаймі
*/

// ❌ any — TypeScript не перевіряє
const processAny = (value: any): string => {
  return value.toString(); // TypeScript мовчить — може впасти
};

// ✅ unknown — безпечна альтернатива
const processUnknown = (value: unknown): string => {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return value.toString();
  return 'невідомий тип'; // TypeScript вимагає обробити всі випадки
};

processUnknown('hello'); // ✅ "hello"
processUnknown(42); // ✅ "42"
processUnknown([]); // ✅ "невідомий тип"

// **ВИСНОВКИ (Тип any)**
/*
1. any вимикає перевірку TypeScript — змінна поводиться як у JavaScript.
2. any сумісний з будь-яким типом у обох напрямках — присвоюється і приймається будь-де.
3. TypeScript не перевіряє операції над any — помилки проявляються тільки у рантаймі.
4. any "заражає" код навколо: параметри, масиви, результати функцій стають any.
5. Легітимні сценарії: міграція JS→TS, бібліотеки без типів, прототипування — завжди тимчасово.
6. Перед any — розглянути unknown, union типи або Type Guards.
7. Правило: якщо можна уникнути any — уникати.
*/

// ===================================================================
// **Тип unknown**
// ===================================================================

/*
unknown — безпечна альтернатива any.
Як і any, приймає будь-яке значення.
На відміну від any — TypeScript забороняє операції над unknown без попередньої перевірки типу.
*/

// **1. Як працювати з unknown?**

/*
unknown не дозволяє звертатись до полів, викликати методи або передавати у типізовані функції
без попередньої перевірки.
Щоб використати значення — спочатку звузити тип через typeof, instanceof або Type Guard.
*/

let input: unknown = 'hello';

input = 34;
input = { id: 1 };
input = null;

// input.toLowerCase();
// console.log(input.id);
// const n: number = input;

// ✅ Звуження через typeof — тоді операції дозволені

const formatInput = (value: unknown): string => {
  if (typeof value === 'string') return value;
  if (typeof value === 'number') return value.toString();
  return 'невідомий тип'; // TypeScript вимагає обробити всі випадки
};

formatInput('hello'); // ✅ "HELLO"
formatInput(3.14); // ✅ "3.14"
formatInput(true); // ✅ "невідомий тип"
formatInput(null); // ✅ "невідомий тип"

// ✅ Звуження через instanceof
const handleError = (error: unknown): string => {
  if (error instanceof Error) {
    return error.message; // ✅ TypeScript знає: тут error — Error
  }
  return 'невідома помилка';
};

handleError(new Error('щось пішло не так')); // ✅ "щось пішло не так"
handleError('рядок помилки'); // ✅ "невідома помилка

// ===================================================================
// **Чим unknown відрізняється від any?**
// ===================================================================

/*
Головна різниця — напрямок сумісності і вимога перевірки.
any: TypeScript довіряє розробнику — перевірок немає.
unknown: TypeScript вимагає перевірки — операції заборонені без звуження.
*/

// **ВИСНОВКИ (Тип unknown)**
/*
1. unknown приймає будь-яке значення — як any.
2. TypeScript забороняє операції над unknown без попередньої перевірки типу.
3. Щоб використати unknown — звузити через typeof, instanceof або Type Guard.
4. any можна присвоїти типізованій змінній — unknown не можна без перевірки.
5. any дозволяє будь-які операції без перевірки — unknown вимагає звуження.
6. unknown у catch — змушує явно перевіряти тип помилки (з strict або useUnknownInCatchVariables).
7. Правило вибору: unknown — коли тип невідомий але потрібна безпека. any — крайній захід.
*/

// ===================================================================
// **Type assertions (as)**
// ===================================================================

/*
Type assertion — явне вказування TypeScript якого типу є значення.
Синтаксис: value as Type
Не перетворює значення у рантаймі — тільки повідомляє TypeScript про тип.
*/

const userName = document.getElementById('username') as HTMLInputElement;
// console.log(userName.value);

const raw: unknown = 'hEllo';

const str = raw as string;
// console.log(str.toLowerCase());

// ===================================================================
// **Навіщо потрібні assertions?**
// ===================================================================

/*
Assertions потрібні коли розробник знає тип точніше ніж TypeScript може вивести.
Типові сценарії: DOM API, дані з API, звуження з union до конкретного типу.
*/

// **1. DOM API**

/*
DOM методи повертають широкі типи: getElementById → HTMLElement | null.
Розробник знає який саме елемент — assertion звужує до конкретного типу.
*/

// ✅ Без assertion — TypeScript бачить HTMLElement | null
const el = document.getElementById('price');
// el.value; // ❌ ПОМИЛКА: HTMLElement не має value

// ✅ З assertion — TypeScript знає конкретний тип
const priceInput = document.getElementById('price') as HTMLInputElement | null;
if (priceInput) {
  priceInput.value; // ✅ HTMLInputElement має value
}

// **2. Звуження union до конкретного типу**

/*
Коли TypeScript виводить широкий union, але розробник знає точний тип у цьому місці.
*/

type PendingOrder = {
  id: number;
  status: 'pending';
  total: number;
};

type ShippedOrder = {
  id: number;
  status: 'shipped';
  trackingCode: string;
  total: number;
};

type AnyOrder = PendingOrder | ShippedOrder;

const getTracking = (order: AnyOrder): string => {
  // TypeScript не знає що тут order — ShippedOrder
  // ✅ assertion — розробник знає точний тип у цьому контексті

  const shipped = order as ShippedOrder;
  return shipped.trackingCode;
};

// console.log(
//   getTracking({ id: 1, status: 'shipped', trackingCode: '123x', total: 500 })
// );

// ===================================================================
// **Небезпека неправильних assertions**
// ===================================================================

/*
Assertion — обіцянка TypeScript що розробник знає тип.
TypeScript довіряє цій обіцянці і не перевіряє.
Якщо assertion неправильний — RuntimeError без попередження від TypeScript.
*/

// const getTracking = (order: AnyOrder): string => {
//   // TypeScript не знає що тут order — ShippedOrder
//   // ✅ assertion — розробник знає точний тип у цьому контексті

//   const shipped = order as ShippedOrder;
//   return shipped.trackingCode;
// };

// const order = { id: 1, status: 'shipped', total: 500 } as ShippedOrder;

// console.log(getTracking(order));

// **ВИСНОВКИ (Type assertions)**
/*
1. Type assertion: value as Type — повідомляє TypeScript про тип без перетворення у рантаймі.
2. as — єдиний актуальний синтаксис, <Type> застарілий і не працює у .tsx.
3. Assertions потрібні коли розробник знає тип точніше ніж TypeScript може вивести.
4. Типові сценарії: DOM API, JSON відомої структури, звуження union.
5. Assertion — обіцянка TypeScript, яку він не перевіряє — помилковий as дає хибну впевненість.
6. Правило: as — для звуження відомого типу. Type Guard — для перевірки невідомого. */

// ===================================================================
// **Приведення типів у DOM**
// ===================================================================

/*
DOM API повертає широкі типи: querySelector → Element | null, getElementById → HTMLElement | null.
TypeScript не знає який саме елемент у розмітці — розробник знає.
Два інструменти: as для звуження типу, перевірка на null перед використанням.
*/

// **1. Використання type assertion**

/*
DOM методи повертають базові типи — HTMLElement, Element.
Конкретні властивості (value, checked, src) є тільки у підтипах.
as звужує до конкретного типу елемента.
*/

// ❌ Без assertion — TypeScript бачить HTMLElement
const input2 = document.getElementById('email');
// input.value; // ❌ ПОМИЛКА: Property 'value' does not exist on type 'HTMLElement'

// ✅ as HTMLInputElement — TypeScript знає конкретний тип
const emailInput = document.getElementById('email') as HTMLInputElement | null;

emailInput?.value; // ✅
emailInput?.disabled; // ✅

// ✅ querySelector — повертає Element | null, звужуємо до конкретного
const form = document.querySelector('.order-form') as HTMLFormElement | null;
form?.submit(); // ✅ HTMLFormElement має метод submit

const checkbox = document.querySelector('#agree') as HTMLInputElement | null;
checkbox?.checked; // ✅ HTMLInputElement має checked

// ✅ Типові пари: метод → assertion
// getElementById      → as HTMLInputElement, as HTMLButtonElement, as HTMLSelectElement
// querySelector       → as HTMLFormElement, as HTMLImageElement, as HTMLAnchorElement

// ===================================================================
// **Перевірка на null**
// ===================================================================

/*
getElementById і querySelector повертають null якщо елемент не знайдено.
as не прибирає null — TypeScript і так дозволяє звернення після as, але рантайм впаде.
Перед використанням DOM елемента — завжди перевіряти на null.
*/

// **1. Проблема null у DOM**

/*
as HTMLInputElement не захищає від null — assertion тільки змінює тип.
Якщо елемент відсутній у розмітці — рантайм впаде незалежно від assertion.
*/

// ❌ as без перевірки на null — небезпечно
const btn = document.getElementById('submit-btn') as HTMLButtonElement;
// btn.click(); // ❌ RuntimeError якщо елемент відсутній у розмітці

// ✅ Перевірка через if перед використанням
const submitBtn = document.getElementById(
  'submit-btn'
) as HTMLButtonElement | null;

if (submitBtn) {
  submitBtn.click(); // ✅ TypeScript знає: тут submitBtn — HTMLButtonElement
  submitBtn.disabled = true;
}

// ✅ Альтернатива — optional chaining
const titleEl = document.getElementById('page-title') as HTMLElement | null;
titleEl?.textContent; // ✅ undefined якщо null — без RuntimeError

// **2. Патерн: assertion + null check разом**

/*
Стандартний патерн роботи з DOM:
1. Отримати елемент
2. Звузити тип через as
3. Перевірити на null перед використанням
*/

const getFormValues = (): {
  email: string;
  password: string;
  isAdmin: boolean;
} | null => {
  const emailEl = document.getElementById('email') as HTMLInputElement | null;
  const passwordEl = document.getElementById(
    'password'
  ) as HTMLInputElement | null;
  const isAdminEl = document.getElementById(
    'isAdmin'
  ) as HTMLInputElement | null;

  if (!emailEl || !passwordEl || !isAdminEl) return null;

  return {
    email: emailEl.value,
    password: passwordEl.value,
    isAdmin: isAdminEl.checked,
  };
};

const result = getFormValues();
// console.log(result);

// **ВИСНОВКИ (Приведення типів у DOM)**
/*
1. DOM методи повертають широкі типи — HTMLElement, Element, або null.
2. as звужує до конкретного підтипу: HTMLInputElement, HTMLFormElement тощо.
3. Конкретні властивості (value, checked, src) доступні тільки після звуження.
4. as не захищає від null — assertion змінює тип, але не значення.
5. Стандартний патерн: as HTMLInputElement | null → if перевірка → використання.
6. ?. — альтернатива if: безпечний доступ без явної перевірки.
7. Якщо кілька елементів — перевіряти всі одразу: if (!a || !b) return null.
*/

// ===================================================================
// **Коли assertions небезпечні**
// ===================================================================

/*
Assertion небезпечний коли реальне значення не відповідає заявленому типу.
TypeScript не перевіряє відповідність — помилка проявляється тільки у рантаймі.
Три головні небезпечні патерни: unknown без перевірки, розширення типу, as any.
*/

// **1. unknown без перевірки**

/*
Найчастіша помилка — assertion на unknown замість Type Guard.
TypeScript мовчить, але структура значення не гарантована.
*/

// ❌ assertion на unknown — структура не перевірена
const processApiData = (data: unknown): void => {
  const order = data as Order;
  console.log(order.total * 1.2); // ❌ якщо data не Order — NaN або RuntimeError
};

// ✅ Type Guard — структура перевірена у рантаймі
const isOrder = (value: unknown): value is Order =>
  typeof value === 'object' &&
  value !== null &&
  'id' in value &&
  'total' in value &&
  typeof value['total'] === 'number' &&
  'status' in value;

const processApiDataSafe = (data: unknown): void => {
  if (!isOrder(data)) return;
  console.log(data.total * 1.2); // ✅ структура гарантована
};

// **2. Розширення типу через assertion**

/*
as не може розширити тип до несумісного — TypeScript заблокує.
Але as дозволяє "звузити" до підтипу навіть якщо це неправда.
*/

// ❌ assertion звужує до підтипу — TypeScript дозволяє, рантайм може впасти
type AdminUser = User & { permissions: string[] };

const regularUser: User = {
  id: 1,
  name: 'Ivan',
  role: 'viewer',
};
const admin = regularUser as AdminUser;
console.log(admin.permissions.join(', ')); // ❌ RuntimeError: permissions is undefined

// **ВИСНОВКИ (Сценарії type assertions)**
/*
1. Безпечний assertion — коли тип відомий з контексту: DOM, JSON відомої структури.
2. Небезпечний assertion — коли тип припускається без перевірки структури.
3. unknown без перевірки — assertion не гарантує структуру, Type Guard гарантує.
4. Звуження до підтипу — TypeScript дозволяє as до підтипу навіть якщо поля відсутні.
6. Загальне правило: assertion виправданий коли тип відомий. Якщо є сумніви — Type Guard.
*/
