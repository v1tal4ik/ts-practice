// 03.Union Types, Literal Types, Alias

// ===================================================================
// **Union Types (Обʼєднання типів)**
// ===================================================================

/*
Union Type — це тип, який може бути ОДНИМ З КІЛЬКОХ варіантів.

Простими словами:
- або цей тип, або інший
- змінна може приймати різні типи значень

Синтаксис: тип1 | тип2 | тип3
*/

// **1. Union Types (Обʼєднання типів)**

/*
Використовується коли значення може бути різних типів.
Наприклад: id може бути числом або рядком.
*/

let id: number | string;

id = 10; // ✅
id = 'abc123'; // ✅
// id = true;   // ❌ boolean не входить в union

// ✅ Union у параметрах функції
const printId = (id: number | string) => {
  console.log(id);
};

// printId(1)
// printId("jfnv")
// printId({})

// ✅ Union з трьома типами
let value: number | string | boolean;

value = 42;
value = 'hello';
value = true;

/*
На практиці Union використовують для:
- id (число або рядок)
- статусів
- відповідей з сервера
- полів форм
*/

// **2. Union тип для масиву**

/*
Масив може містити елементи РІЗНИХ типів через Union.

Синтаксис: (тип1 | тип2)[]
*/

// ✅ Масив з трьома типами
const mixed: (number | string | boolean)[] = [1, 'hello', true, 42, 'world'];

// mixed[0] = {}

// ✅ Масив id (число або рядок)
const ids: (number | string)[] = [1, 2, 'abc', 'user-10', 3];

ids.push(4); // ✅
ids.push('xyz'); // ✅
// ids.push(true); // ❌

// **3. Union тип у полях обʼєкта**

/*
Поля обʼєкта також можуть мати Union тип.
Це корисно коли поле може приймати різні значення.
*/

interface Product {
  id: number | string;
  title: string;
  price: number;
  discount?: string | number;
}

const product1: Product = { id: 1, title: 'Phone', price: 10000 };
const product2: Product = {
  id: 'prod-abc',
  title: 'Laptop',
  price: 35000,
  discount: '10%',
};
const product3: Product = { id: 2, title: 'Case', price: 500, discount: 50 };

interface Order1 {
  id: number | string;
  status: 'pending' | 'delivered' | 'canceled';
  total: number;
}

const order1: Order1 = { id: 1, status: 'pending', total: 5000 };
const order2: Order1 = { id: 2, status: 'delivered', total: 12000 };
const order3: Order1 = { id: 2, status: 'canceled', total: 12000 };

// order1.status = "done"; // ❌ не входить в union

// **4. Перевірка типів через typeof**

/*
Коли змінна має Union тип, TypeScript НЕ ЗНАЄ точно який тип зараз.
Тому перед використанням специфічних методів — треба ПЕРЕВІРИТИ тип.

Для цього використовують typeof.*/

const formatId = (id: number | string): string => {
  if (typeof id === 'string') {
    return id.toUpperCase();
  }
  return id.toFixed();
};

// console.log(formatId('user-10'));

const printValue = (value: number | string | boolean): void => {
  if (typeof value === 'number') {
    console.log('Число:', value * 2);
  } else if (typeof value === 'string') {
    console.log('Рядок:', value.toUpperCase());
  } else {
    console.log('Булеве:', value ? 'так' : 'ні');
  }
};

// printValue(10); // Число: 20
// printValue('hello'); // Рядок: HELLO
// printValue(null); // Булеве: так

/*
ВАЖЛИВО:
Без typeof TypeScript не дозволить викликати методи,
які є тільки у одного з типів Union.

// ❌ Помилка без перевірки:
const bad = (val: number | string) => {
	val.toUpperCase(); // ❌ number не має toUpperCase
};
*/

/*
На практиці typeof використовують для:
- обробки даних з форм
- відповідей з API
- функцій з гнучкими параметрами
*/

// **5. Комбінування Union з Type Alias**

/*
Type Alias + Union = зручний спосіб описати
набір допустимих значень і повторно використовувати його.
*/

type Status = 'pending' | 'approved' | 'rejected' | 'done';

let userStatus: Status = 'pending';

// userStatus = 'done';

// ✅ Alias для ролі
type Role = 'admin' | 'editor' | 'viewer';

// ✅ Alias для id
type UserId = number | string | null;

// ✅ Використання alias у обʼєкті

interface User {
  id: UserId;
  name: string;
  status: Status;
  role: Role;
}

const user1: User = { id: 1, name: 'Ivan', status: 'pending', role: 'admin' };
const user2: User = {
  id: 'u-abc',
  name: 'Olga',
  status: 'approved',
  role: 'viewer',
};

// ✅ Alias у функції

const changeStatus = (user: User, newStatus: Status) => {
  // console.log('Статус змінено на:', newStatus);
  return { ...user, status: newStatus };
};

const updated = changeStatus(user1, 'done');

// console.log(updated);

// ✅ Комбінування кількох alias
type AdminOrEditor = 'admin' | 'editor';

const canEdit = (role: AdminOrEditor): boolean => {
  return role === 'admin' || role === 'editor';
};

// console.log(canEdit('admin')); // true
// console.log(canEdit('editor')); // true
// console.log(canEdit('viewer')); // помилка

// **ВИСНОВКИ (Union Types)**
/*
1. Union Type дозволяє змінній мати кілька можливих типів.
2. Синтаксис: тип1 | тип2 | тип3.
3. Масиви з Union: (тип1 | тип2)[].
4. Поля обʼєктів також можуть мати Union тип.
5. typeof обовʼязковий перед використанням специфічних методів.
6. Type Alias + Union = зручний спосіб описати допустимі значення.
7. Union робить код гнучким, але typeof зберігає безпеку типів.
*/

// ===================================================================
// **Literal Types (Літеральні типи)**
// ===================================================================

/*
Literal Type — це тип, який дозволяє КОНКРЕТНЕ значення, а не весь тип.

Різниця:
- string → будь-який рядок
- "admin" → ТІЛЬКИ рядок "admin"

- number → будь-яке число
- 200 → ТІЛЬКИ число 200

Синтаксис: "конкретне значення" | "інше значення"
*/

// **1. Типи літералів**

/*
Замість широкого типу (string, number) — вказуємо ТОЧНІ допустимі значення.
TypeScript не дозволить передати нічого іншого.
*/

// ✅ Рядковий літерал
let direction: 'left' | 'right' | 'up' | 'down';

direction = 'left'; // ✅
direction = 'right'; // ✅
// direction = "forward"; // ❌ не входить у літерал

// ✅ Числовий літерал
let statusCode: 200 | 201 | 400 | 404 | 500;

statusCode = 200; // ✅
statusCode = 404; // ✅
// statusCode = 302; // ❌

// ✅ Булевий літерал
let isConfirmed: true;

isConfirmed = true;
// isConfirmed = false; // ❌

// ✅ Літерал у функції

const move = (direction: 'left' | 'right' | 'up' | 'down') => {
  console.log(`Рух у напрямку: ${direction}`);
};

// move('frvfgvgfv');

// ✅ Літерал як тип повернення

const getRole = (isAdmin: boolean): 'admin' | 'user' => {
  return isAdmin ? 'admin' : 'user';
};

// console.log(getRole(false));

/*
На практиці Literal Types використовують для:
- напрямків руху
- HTTP-методів (GET, POST, PUT, DELETE)
- кодів відповіді
- фіксованих значень конфігурації
*/

// **2. Типізація конфігурацій, статусів, кнопок**

/*
Literal Types ідеально підходять для опису:
- статусів сутностей
- варіантів кнопок
- тем оформлення
- розмірів
- конфігурацій

Це робить код САМОДОКУМЕНТОВАНИМ — одразу видно, які значення допустимі.
*/

// ✅ Статуси замовлення
type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

interface Order {
  id: number;
  status: OrderStatus;
  total: number;
}

const order: Order = { id: 1, status: 'pending', total: 5000 };
// order.status="done"

// ✅ Варіанти кнопки (UI)
type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface Button {
  label: string;
  variant: ButtonVariant;
  size: ButtonSize;
  disabled?: boolean;
}

const submitBtn: Button = { label: 'Зберегти', variant: 'primary', size: 'md' };
const deleteBtn: Button = {
  label: 'Видалити',
  variant: 'danger',
  size: 'sm',
  disabled: false,
};

// ✅ Теми оформлення
type Theme = 'light' | 'dark' | 'system';

type AppConfig = {
  theme: Theme;
  language: 'uk' | 'en' | 'de';
  fontSize: 'small' | 'medium' | 'large';
};

const config: AppConfig = {
  theme: 'dark',
  language: 'uk',
  fontSize: 'medium',
};

// config.theme = "blue"; // ❌

// ✅ HTTP-методи
type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type ApiRequest = {
  url: string;
  method: HttpMethod;
  body?: object;
};

const getUsers: ApiRequest = { url: '/api/users', method: 'GET' };
const createUser: ApiRequest = {
  url: '/api/users',
  method: 'POST',
  body: { name: 'Ivan' },
};

// ✅ Функція з literal-параметром
const setTheme = (theme: Theme): void => {
  console.log('Тема встановлена:', theme);
};

// setTheme('dark'); // ✅
// setTheme('light'); // ✅
// setTheme("blue"); // ❌

// **ВИСНОВКИ (Literal Types)**
/*
1. Literal Type — це тип з КОНКРЕТНИМИ допустимими значеннями.
2. Можна використовувати рядкові, числові та булеві літерали.
3. Literal Types роблять код самодокументованим.
4. Ідеально підходять для статусів, варіантів, конфігурацій.
5. TypeScript одразу показує помилку при недопустимому значенні.
6. Комбінуються з Type Alias для повторного використання.
7. Literal Types + Union = потужний інструмент для опису обмежених наборів значень.
*/

// ===================================================================
// **Type Alias (Псевдоніми типів)**
// ===================================================================

/*
Type Alias — це НАЗВА для типу.
Замість того щоб писати тип кожного разу — даємо йому імʼя і використовуємо повторно.

Синтаксис: type Назва = тип;
*/

/*
Alias можна створити для будь-якого типу:
- примітиву
- union
- обʼєкта
- функції
- масиву
*/

type Age = number;
type Username = string;
type IsActive = boolean;
type ApiRequest2 = {
  url: string;
  method: HttpMethod;
  body?: object;
};

// ✅ Alias для функції

type Formatter = (value: number) => string;

const formatPrice: Formatter = (value) => `${value} грн`;
const formatPercent: Formatter = (value) => `${value}%`;

// ✅ Alias для масиву
type NumberList = number[];
type StringList = string[];

const scores: NumberList = [10, 20, 30];
const tags: StringList = ['ts', 'js', 'react'];

// **2. Alias для обʼєктів**
/*
Найчастіше alias використовують саме для обʼєктів.
Описуємо структуру один раз — використовуємо скрізь.
*/

type User2 = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const user3: User2 = {
  id: 1,
  name: 'Ivan',
  email: 'ivan@gmail.com',
  isActive: true,
};
const user4: User2 = {
  id: 2,
  name: 'Olga',
  email: 'olga@gmail.com',
  isActive: false,
};

// **5. Побудова нових alias-типів на основі інших**

/*
Alias можна будувати НА ОСНОВІ вже існуючих alias.
Це дозволяє створювати складні типи з простих.
*/

type Address = {
  city: string;
  street: string;
  house: number;
};

type Contacts = {
  email: string;
  phone?: string;
};

// ✅ Новий тип на основі існуючих
type Customer = {
  id: number;
  name: string;
  address: Address;
  contacts: Contacts;
};

const customer = {
  id: 1,
  name: 'Sofia',
  address: { city: 'Kyiv', street: 'Shevchenka', house: 10 },
  contacts: { email: 'sofia@gmail.com', phone: '+380991234567' },
};

// **6. Обʼєднання alias-типів**

/*
Union обʼєднує кілька alias у ОДИН тип.
Значення може бути ОДНИМ З варіантів.
*/

type Dog = {
  name: string;
  breed: string;
};

type Cat = {
  name: string;
  isIndoor: boolean;
};

type Bird = {
  name: string;
  canFly: boolean;
};

type Pet = Dog | Cat | Bird;

const pet1: Pet = {
  name: 'Buddy',
  breed: 'Golden Retriever',
};

const pet2: Pet = {
  name: 'Whiskers',
  isIndoor: true,
};

const pets: Pet[] = [];

/*
На практиці:
- різні типи сутностей в одному списку
- відповіді API з різною структурою
- події різних типів
*/

// **Перетин (intersection)**

/*
Intersection обʼєднує кілька alias в ОДИН тип,
де обʼєкт МАЄ МАТИ ВСІ поля з усіх типів одночасно.

Синтаксис: тип1 & тип2
*/

type WithId = { id: number };

type WithTimestamps = {
  createdAt: Date;
  updatedAt: Date;
};

type BaseModel = WithId & WithTimestamps;

// ✅ BaseModel вимагає id + createdAt + updatedAt

const entity: BaseModel = {
  id: 1,
  createdAt: new Date(),
  updatedAt: new Date(),
};

// ✅ Розширення через intersection

type UserEntity = User & WithTimestamps;

const user5: UserEntity = {
  id: 1,
  name: 'Ivan',
  role: 'admin',
  status: 'pending',
  createdAt: new Date(),
  updatedAt: new Date(),
};

/*
На практиці intersection використовують для:
- додавання спільних полів (id, timestamps)
- розширення базових типів
- міксинів
*/

// **ВИСНОВКИ (Intersection Types)**
/*
1. Intersection (&) обʼєднує кілька типів — обʼєкт має мати ВСІ поля.
2. Відрізняється від Union: & — і те, і те; | — або те, або те.
3. Зручний для обʼєднання незалежних частин структури.
4. Ідеально підходить для додавання спільних полів (timestamps, status).
5. Спрощує типізацію API-відповідей через базову обгортку + конкретні дані.
6. Робить код масштабованим — змінюєш базовий тип, зміни скрізь.
*/

// ===================================================================
// **Дискриміновані Union-и (Discriminated Unions)**
// ===================================================================

/*
Дискримінований Union — це Union з кількох типів,
де кожен тип має СПІЛЬНЕ ПОЛЕ з ЛІТЕРАЛЬНИМ значенням.

Це поле називається ДИСКРИМІНАНТ — воно дозволяє TypeScript
точно визначити, який саме тип зараз використовується.

Синтаксис:
type A = { kind: "a"; ... }
type B = { kind: "b"; ... }
type AB = A | B;

Потім через switch/if по полю kind — TypeScript сам звужує тип.
*/

// **1. Повідомлення**

/*
Класичний приклад — система повідомлень.
Кожен тип повідомлення має свою структуру,
але спільне поле type з літеральним значенням.
*/

type TextMessage = {
  type: 'text';
  content: string;
  author: string;
};

type ImageMessage = {
  type: 'image';
  url: string;
  alt?: string;
};

type SystemMesage = {
  type: 'system';
  message: string;
  timestamp: Date;
};

// ✅ Дискримінований Union

type Message = TextMessage | ImageMessage | SystemMesage;

const printMessage = (msg: Message) => {
  if (msg.type === 'text') {
  }
  if (msg.type === 'image') {
  }
  if (msg.type === 'system') {
  }
};

/*
На практиці:
- чати та месенджери
- системні сповіщення
- логи подій
*/

// **2. Робота з дискримінантом**
/*
Дискримінант — це поле, яке ОДНОЗНАЧНО визначає тип.
Зазвичай називається: type, kind, tag, status.

TypeScript автоматично ЗВУЖУЄ тип всередині кожної гілки —
це називається Type Narrowing.
*/

type LoadingState = {
  kind: 'loading';
};

type SuccessState = {
  kind: 'success';
  data: string[];
};

type ErrorState = {
  kind: 'error';
  message: string;
  code: number;
};

type RequestState = LoadingState | SuccessState | ErrorState;

const handleState = (state: RequestState) => {
  if (state.kind === 'loading') {
  }
  if (state.kind === 'success') {
  }
  if (state.kind === 'error') {
  }
};

/*
ВАЖЛИВО:
Без дискримінанту TypeScript не знає який тип у Union.
З дискримінантом — точно знає і підказує правильні поля.

На практиці:
- стани завантаження (loading / success / error)
- обробка подій
- FSM (кінцеві автомати)
*/

// ===================================================================
// **Тип Record**
// ===================================================================

/*
Record<Keys, Values> — це вбудований утиліт-тип TypeScript
для опису обʼєкта, де:
- Keys — тип ключів
- Values — тип значень

Синтаксис: Record<KeyType, ValueType>

Простими словами:
- Record<string, number> → обʼєкт де всі ключі string, всі значення number
- Record<"a" | "b", boolean> → обʼєкт з ключами "a" і "b", значення boolean
*/

// **1. Тип Record**

/*
Базове використання Record для опису словників і мап.
*/

// ✅ Простий Record: ключ — string, значення — number

const scores1: Record<string, number> = {
  math: 95,
  physics: 87,
  chemistry: 92,
  1: 89,
};

// ✅ Record з літеральними ключами

type Day = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

const workingHours: Record<Day, number> = {
  mon: 8,
  tue: 8,
  wed: 8,
  thu: 8,
  fri: 6,
  sat: 0,
  sun: 0,
};

// ✅ Record з обʼєктом як значенням
type UserInfo = {
  name: string;
  age: number;
  isConfirmed?: boolean;
};

const usersById: Record<number, UserInfo> = {
  1: { name: 'Ivan', age: 30, isConfirmed: true },
  2: { name: 'Olga', age: 25 },
  3: { name: 'Sergii', age: 35 },
};

/*
На практиці:
- словники та мапи
- кеш даних
- індексовані колекції
*/

// **ВИСНОВКИ (Record)**
/*
1. Record<Keys, Values> — утиліт-тип для обʼєктів з однотипними значеннями.
2. Keys може бути string, number або літеральним union-типом.
3. Літеральні ключі змушують TypeScript вимагати всі варіанти.
4. Record коротший і масштабованіший за ручний опис.
5. Ручний опис виправданий коли значення різних типів.
6. Ідеально підходить для словників, мап, конфігурацій, палітр.
7. Вкладений Record дозволяє описувати матриці дозволів і налаштувань.
*/
