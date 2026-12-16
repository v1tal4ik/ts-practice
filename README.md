# 08. Основи ООП у TypeScript

## Зміст

1. [Класи](#1-класи)
2. [Класи та об'єкти](#2-класи-та-обєкти)
3. [Конструктори](#3-конструктори)
4. [Модифікатори доступу](#4-модифікатори-доступу)
5. [Наслідування класів](#5-наслідування-класів)
6. [Абстрактні класи](#6-абстрактні-класи)

---

## 1. Класи

Клас — шаблон для створення об'єктів з однаковою структурою і поведінкою. У TypeScript клас — це одночасно тип і конструктор об'єктів.

```ts
class Order {
  id: number;
  status: OrderStatus;
  total: number;

  constructor(id: number, total: number) {
    this.id = id;
    this.status = "pending";
    this.total = total;
  }

  getInfo(): string {
    return `Замовлення #${this.id}, статус: ${this.status}, сума: ${this.total} грн`;
  }

  cancel(): void {
    this.status = "cancelled";
  }
}

const order = new Order(1, 5000);
console.log(order.getInfo()); // ✅ "Замовлення #1, статус: pending, сума: 5000 грн"
order.cancel();
// order.nonExistent; // ❌ Property 'nonExistent' does not exist

// ❌ Функціональний підхід — дані і логіка розділені
const deactivateUser = (user: UserData): UserData => ({ ...user, isActive: false });

// ✅ ООП підхід — дані і логіка разом
class User {
  constructor(public name: string, public isActive: boolean = true) {}
  deactivate(): void { this.isActive = false; }
}
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Клас — шаблон для створення об'єктів з однаковою структурою і поведінкою |
| 2 | `constructor` викликається при `new` — ініціалізує поля екземпляра |
| 3 | Поля зберігають стан, методи описують поведінку об'єкта |
| 4 | У TypeScript клас — це одночасно тип і конструктор: TypeScript знає тип екземпляра |
| 5 | Функціональний підхід — дані і функції окремо, функції повертають нові об'єкти |
| 6 | ООП підхід — дані і методи разом, методи можуть змінювати стан |
| 7 | Вибір підходу залежить від задачі: ООП зручніший коли об'єкт має складну поведінку і стан |

---

## 2. Класи та об'єкти

Додаткові деталі синтаксису: ініціалізація полів і незалежність екземплярів.

```ts
// ❌ Поле без ініціалізації — помилка зі strict: true
class Cart {
  items: string[]; // ❌ Property 'items' has no initializer
  constructor() {}
}

// ✅ Варіант 1: у constructor
class CartA {
  items: string[];
  constructor() { this.items = []; }
}

// ✅ Варіант 2: inline
class CartB {
  items: string[] = [];
  discount: number = 0;
}

// ✅ Варіант 3: опціональне поле
class CartC {
  items: string[] = [];
  promoCode?: string; // string | undefined
}

// ✅ Кожен екземпляр незалежний
const laptop = new Product("Laptop", 35000);
const phone = new Product("Phone", 15000);
laptop.price = 32000;
console.log(laptop.price); // ✅ 32000
console.log(phone.price);  // ✅ 15000 — не змінився
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | Поля без ініціалізації — помилка зі `strict: true` |
| 2 | Три варіанти ініціалізації: у `constructor`, inline (`= value`), опціональне (`?`) |
| 3 | Кожен екземпляр має власну копію полів — незалежний від інших |

---

## 3. Конструктори

`constructor` — спеціальний метод що викликається автоматично при `new`. TypeScript додає типізацію параметрів і скорочений синтаксис оголошення полів.

```ts
// ✅ Параметри за замовчуванням
class Order {
  constructor(
    public id: number,
    public total: number,
    public status: OrderStatus = "pending"
  ) {}
}

const order1 = new Order(1, 5000);            // ✅ status = "pending"
const order2 = new Order(2, 3000, "shipped"); // ✅ status = "shipped"

// ❌ Довгий запис — поля оголошуються двічі
class ProductVerbose {
  name: string;
  price: number;
  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

// ✅ Короткий запис — поля оголошуються прямо у constructor
class Product {
  constructor(
    public name: string,
    public price: number,
    public inStock: boolean = true
  ) {}
}

const p = new Product("Laptop", 35000);
console.log(p.name);    // ✅ "Laptop"
console.log(p.inStock); // ✅ true
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `constructor` викликається автоматично при `new` — ініціалізує поля екземпляра |
| 2 | Якщо `constructor` не оголошено — TypeScript створює порожній автоматично |
| 3 | TypeScript перевіряє кількість і типи аргументів при виклику `new` |
| 4 | Параметри з дефолтом — значення використовується якщо аргумент не передано |
| 5 | Короткий запис: `public`/`private`/`readonly` у параметрах — поле оголошується і присвоюється автоматично |
| 6 | Короткий запис скорочує код — не треба окремо оголошувати поля і писати `this.field = field` |

---

## 4. Модифікатори доступу

Контролюють звідки можна читати і змінювати поля та методи. Без модифікатора — `public` за замовчуванням.

```ts
// ✅ public — доступ звідусіль
class Product {
  public name: string;
  constructor(name: string) { this.name = name; }
}
product.name = "Phone"; // ✅

// ✅ private — тільки всередині класу
class BankAccount {
  private balance: number;
  constructor(private owner: string, balance: number) {
    this.balance = balance;
  }
  deposit(amount: number): void { this.balance += amount; }
  getBalance(): number { return this.balance; }
}
// account.balance; // ❌ Property 'balance' is private

// ✅ protected — всередині класу і підкласів
class Animal {
  protected sound: string;
  constructor(public name: string, sound: string) { this.sound = sound; }
}
class Dog extends Animal {
  bark(): string { return `${this.name}: ${this.sound}`; } // ✅ protected доступний
}
// dog.sound; // ❌ Property 'sound' is protected

// ✅ Короткий запис з модифікаторами
class Order {
  constructor(
    public id: number,
    private status: string,
    protected total: number
  ) {}
  getStatus(): string { return this.status; } // ✅ private доступний всередині
}
// order.status; // ❌ private
// order.total;  // ❌ protected
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `public` — доступ звідусіль: всередині класу, підкласах, ззовні. Значення за замовчуванням |
| 2 | `private` — доступ тільки всередині класу. Захищає внутрішній стан від прямої зміни ззовні |
| 3 | `protected` — доступ всередині класу і підкласів. Ззовні — заборонено |
| 4 | Модифікатори перевіряються тільки TypeScript — у рантаймі JS їх немає |
| 5 | Короткий запис: модифікатор у параметрі `constructor` — поле оголошується автоматично |
| 6 | Правило вибору: `public` — відкритий API, `private` — внутрішній стан, `protected` — для наслідування |

---

## 5. Наслідування класів

`extends` — підклас отримує поля і методи батька. `super()` — обов'язковий виклик constructor батька до першого `this`.

```ts
class Vehicle {
  constructor(public brand: string, public speed: number) {}
  getInfo(): string { return `${this.brand}, ${this.speed} км/год`; }
}

class Car extends Vehicle {
  constructor(brand: string, speed: number, public doors: number) {
    super(brand, speed); // ✅ обов'язково до this
  }
  getInfo(): string {
    return `${super.getInfo()}, дверей: ${this.doors}`; // ✅ super.method()
  }
}

console.log(new Car("Toyota", 180, 4).getInfo());
// ✅ "Toyota, 180 км/год, дверей: 4"

// ✅ Перевизначення методів
class Notification {
  constructor(public title: string, public message: string) {}
  send(): string { return `[${this.title}]: ${this.message}`; }
}

class UrgentNotification extends Notification {
  send(): string { return `🚨 ТЕРМІНОВО: ${super.send()}`; } // ✅ розширення
}

// ✅ protected у наслідуванні
class User {
  constructor(public name: string, protected role: string, private password: string) {}
}
class AdminUser extends User {
  getInfo(): string {
    return `${this.name} — ${this.role}`; // ✅ protected доступний
    // this.password; // ❌ private недоступний
  }
}

// ✅ Ланцюжок: Shape → Rectangle → Square
class Square extends Rectangle {
  constructor(color: string, side: number) {
    super(color, side, side); // ✅ Square — прямокутник де width === height
  }
}
console.log(new Square("red", 5).area()); // ✅ 25 — метод з Rectangle
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `extends` — підклас отримує всі `public` і `protected` поля і методи батька |
| 2 | `super()` у `constructor` підкласу — обов'язковий виклик до першого використання `this` |
| 3 | `super.method()` — виклик методу батька з підкласу або перевизначеного методу |
| 4 | Перевизначення методу — підклас оголошує метод з тим самим іменем і новою реалізацією |
| 5 | `protected` — доступний у підкласах, `private` — тільки у класі де оголошено |
| 6 | Ланцюжок наслідування — кожен рівень розширює попередній, методи доступні з будь-якого рівня |

---

## 6. Абстрактні класи

`abstract class` — не можна створити напряму через `new`. Визначає спільну структуру і поведінку для підкласів.

```ts
abstract class Payment {
  constructor(public id: number, public amount: number) {}

  // ✅ Звичайний метод — спільний для всіх підкласів
  getInfo(): string { return `Платіж #${this.id} на суму ${this.amount} грн`; }

  // ✅ Abstract методи — підклас зобов'язаний реалізувати
  abstract process(): string;
  abstract cancel(): void;
}

// new Payment(1, 5000); // ❌ Cannot create an instance of an abstract class

class CardPayment extends Payment {
  constructor(id: number, amount: number, private cardNumber: string) {
    super(id, amount);
  }
  process(): string { return `Картка **** ${this.cardNumber.slice(-4)}: ${this.amount} грн`; }
  cancel(): void { console.log(`Скасування #${this.id}`); }
}
// class BrokenPayment extends Payment {} // ❌ must implement process, cancel

// ✅ Abstract властивості
abstract class Discount {
  abstract readonly type: string;
  abstract readonly percentage: number;
  apply(price: number): number { return price * (1 - this.percentage / 100); }
}
class SeasonalDiscount extends Discount {
  readonly type = "Сезонна знижка";
  readonly percentage = 20;
}
console.log(new SeasonalDiscount().apply(1000)); // ✅ 800

// ✅ Шаблонний метод: спільна логіка + унікальна реалізація
abstract class Report {
  abstract generate(): string;
  print(): void {
    console.log("=".repeat(30));
    console.log(this.generate()); // ✅ викликає реалізацію підкласу
    console.log("=".repeat(30));
  }
}

// ✅ interface — тільки контракт, implements кілька
interface Printable { print(): void; }
interface Exportable { export(format: string): string; }
class Document implements Printable, Exportable {
  constructor(public title: string) {}
  print(): void { console.log(`Друк: ${this.title}`); }
  export(format: string): string { return `${this.title}.${format}`; }
}

// ✅ abstract class — контракт + реалізація, extends тільки один
abstract class BaseDocument {
  constructor(public title: string) {}
  getTitle(): string { return this.title; } // ✅ реалізація — в interface неможливо
  abstract render(): string;
}
```

**Висновки:**
| # | Теза |
|---|---|
| 1 | `abstract class` — не можна створити напряму через `new`, тільки через підклас |
| 2 | `abstract method` — метод без реалізації, підклас зобов'язаний реалізувати |
| 3 | `abstract property` — властивість без значення, підклас оголошує з відповідним типом |
| 4 | TypeScript перевіряє реалізацію всіх `abstract` членів — помилка якщо підклас пропустив |
| 5 | Абстрактний клас вирішує дві задачі: спільна реалізація + гарантія контракту |
| 6 | `interface` — тільки контракт без реалізації, клас може `implements` кілька |
| 7 | `abstract class` — контракт зі спільною реалізацією, клас може `extends` тільки один |
