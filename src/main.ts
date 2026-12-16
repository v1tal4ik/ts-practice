// ===================================================================
// **Класи**
// ===================================================================

import type { OrderStatus } from './types';

/*
Клас — шаблон для створення об'єктів з однаковою структурою і поведінкою.
Визначає поля (дані) і методи (дії) які матиме кожен екземпляр.
У TypeScript клас — це одночасно тип і конструктор об'єктів.
*/

// **1. Класи**

/*
Синтаксис класу:
- constructor — метод що викликається при створенні екземпляра через new
- поля — властивості що зберігають стан об'єкта
- методи — функції що описують поведінку об'єкта
*/

class Order {
  id: number;
  status: OrderStatus;
  total: number;

  constructor(id: number, total: number) {
    this.id = id;
    this.status = 'pending';
    this.total = total;
  }

  getInfo(): string {
    return `Order #${this.id} status is ${this.status}`;
  }

  cancel(): void {
    this.status = 'cancelled';
  }
}

const order1 = new Order(1, 5000);
const order2 = new Order(2, 10000);

// console.log(order1.getInfo());
order1.cancel();
// console.log(order1.getInfo());

// console.log(order2.total);
// order2.discount;

// **2. ООП vs функціональний підхід**

/*
Функціональний підхід — дані і функції окремо.
ООП підхід — дані і методи разом в об'єкті (класі).
Обидва підходи вирішують одні задачі — різниця в організації коду.
*/

// ❌ Функціональний підхід — дані і логіка розділені
type UserData = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};

const createUser = (id: number, name: string, email: string): UserData => ({
  id,
  name,
  email,
  isActive: true,
});

const deactivateUser = (user: UserData): UserData => {
  return {
    ...user,
    isActive: false,
  };
};

const getUserInfo = (user: UserData): string =>
  `${user.name} (${user.email}) — ${user.isActive ? 'активний' : 'неактивний'}`;

const user = createUser(1, 'Ivan', 'test@gmail.com');

// console.log(user);
const deactivatedUser = deactivateUser(user);

// console.log(deactivatedUser);

// ✅ ООП підхід — дані і логіка разом
class User {
  id: number;
  name: string;
  email: string;
  isActive: boolean;

  constructor(id: number, name: string, email: string) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.isActive = true;
  }

  deactivate(): void {
    this.isActive = false;
  }

  getInfo(): string {
    return `${this.name} (${this.email}) — ${this.isActive ? 'активний' : 'неактивний'}`;
  }
}

const userOOP = new User(1, 'Ivan', 'ivan@example.com');
userOOP.deactivate();
// console.log(userOOP.getInfo()); // "Ivan (ivan@example.com) — неактивний"

/*
Порівняння підходів:

Функціональний:
- дані і функції окремо
- функції не мутують стан — повертають нові об'єкти
- зручно для простих трансформацій даних

ООП:
- дані і методи разом в класі
- методи можуть змінювати стан об'єкта
- зручно коли об'єкт має складну поведінку і стан
*/

// **ВИСНОВКИ (Класи)**
/*
1. Клас — шаблон для створення об'єктів з однаковою структурою і поведінкою.
2. constructor викликається при new — ініціалізує поля екземпляра.
3. Поля зберігають стан, методи описують поведінку об'єкта.
4. У TypeScript клас — це одночасно тип і конструктор: TypeScript знає тип екземпляра.
5. Функціональний підхід — дані і функції окремо, функції повертають нові об'єкти.
6. ООП підхід — дані і методи разом, методи можуть змінювати стан.
7. Вибір підходу залежить від задачі: ООП зручніший коли об'єкт має складну поведінку і стан.
*/

// ===================================================================
// **Класи та об'єкти**
// ===================================================================

/*
Додаткові деталі синтаксису класів що не розглядались у попередній темі:
ініціалізація полів і незалежність екземплярів.
*/

// **1. Властивості без ініціалізації**

/*
Поле оголошене без значення — помилка зі strict: true.
Три варіанти вирішення: constructor, inline, опціональне ?.
*/

// ❌ Поле без ініціалізації — помилка зі strict

class Cart {
  items: string[];

  constructor() {}
}

// ✅ Варіант 1: ініціалізація у constructor
class Cart1 {
  items: string[] | null;

  constructor() {
    this.items = null;
  }
}

// ✅ Варіант 2: ініціалізація при оголошенні
class Cart2 {
  items: string[] = [];
  discount: number = 0;
}

// ✅ Варіант 3: опціональне поле
class Cart3 {
  items: string[] = [];
  discount: number = 0;
  promoCode?: number;
}

// **2. Незалежність екземплярів**

/*
Кожен екземпляр має власну копію полів — зміна одного не впливає на інший.
*/

class Product {
  name: string;
  price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }
}

const laptop = new Product('Laptop', 35000);
const phone = new Product('Phone', 15000);

laptop.price = 32000;
// console.log(laptop.price); // ✅ 32000
// console.log(phone.price); // ✅ 15000 — не змінився

// **ВИСНОВКИ (Класи та об'єкти)**
/*
1. Поля без ініціалізації — помилка зі strict: true.
2. Три варіанти ініціалізації: у constructor, inline (= value), опціональне (?).
3. Кожен екземпляр має власну копію полів — незалежний від інших.
*/

// ===================================================================
// **Конструктори**
// ===================================================================

/*
constructor — спеціальний метод класу що викликається автоматично при new.
Відповідає за ініціалізацію полів екземпляра.
TypeScript додає типізацію параметрів і скорочений синтаксис оголошення полів.
*/

// **1. Що таке конструктор?**

/*
constructor викликається один раз — при створенні екземпляра через new.
Якщо constructor не оголошено — TypeScript створює порожній автоматично.
Параметри constructor — це аргументи що передаються у new ClassName(...).
*/

// ✅ Клас без явного constructor — TypeScript створює порожній
class Tag {
  name: string = 'default';
}

const tag = new Tag(); // працює без аргументів

// console.log(tag);

// ✅ Клас з constructor — ініціалізація через параметри

class Category {
  name: string;
  slug: string;

  constructor(name: string, slug: string) {
    this.name = name;
    this.slug = slug;
  }
}

const category = new Category('Електроніка', 'electronics');

// console.log(category);

// const category2 = new Category('Побутова техніка') // помилка про не всі параметр

// **2. Параметри за замовчуванням**

/*
Параметри constructor можуть мати значення за замовчуванням — як у звичайних функціях.
Якщо аргумент не передано — використовується значення за замовчуванням.
Параметри з дефолтом завжди після обов'язкових.
*/

class OrderDefault {
  id: number;
  status: OrderStatus;
  total: number;

  constructor(id: number, total: number, status: OrderStatus = 'pending') {
    this.id = id;
    this.status = status;
    this.total = total;
  }

  getInfo(): string {
    return `Order #${this.id} status is ${this.status}`;
  }

  cancel(): void {
    this.status = 'cancelled';
  }
}

const orderDefault1 = new OrderDefault(1, 100);
// console.log(orderDefault1);

const orderDefault2 = new OrderDefault(2, 100, 'delivered');
// console.log(orderDefault2);

// **3. Короткий запис властивостей**

/*
TypeScript дозволяє оголошувати поля прямо у параметрах constructor через модифікатори.
Синтаксис: constructor(public field: type) — замість окремого оголошення і this.field = field.
Працює з public, private, protected, readonly.
Скорочує код — не треба окремо оголошувати поля і присвоювати у constructor.
*/

class ProductInline {
  constructor(
    public id: number,
    public price: number,
    public status: OrderStatus
  ) {}

  getInfo(): void {
    console.log(`Order #${this.id} status is ${this.status}`);
  }
  getPrice(): void {
    console.log(`Order #${this.id} price is ${this.price}`);
  }

  isDelivered(): void {
    console.log(this.status === 'delivered');
  }

  cancel(): void {
    this.status = 'cancelled';
  }
}

const productInline = new ProductInline(1, 1000, 'pending');

// productInline.getInfo();
// productInline.cancel();
// productInline.getInfo();

// productInline.getPrice();
// productInline.price = 5000;
// productInline.getPrice();

// **ВИСНОВКИ (Конструктори)**
/*
1. constructor викликається автоматично при new — ініціалізує поля екземпляра.
2. Якщо constructor не оголошено — TypeScript створює порожній автоматично.
3. TypeScript перевіряє кількість і типи аргументів при виклику new.
4. Параметри з дефолтом — як у функціях: значення використовується якщо аргумент не передано.
5. Короткий запис: public/private/readonly у параметрах constructor — поле оголошується і присвоюється автоматично.
6. Короткий запис скорочує код — не треба окремо оголошувати поля і писати this.field = field.
*/

// ===================================================================
// **Модифікатори доступу**
// ===================================================================

/*
Модифікатори доступу контролюють звідки можна читати і змінювати поля та методи класу.
TypeScript має три модифікатори: public, private, protected.
Без модифікатора — поле вважається public за замовчуванням.
*/

// **1. public — публічний доступ**

/*
public — доступ звідусіль: всередині класу, у підкласах, ззовні.
Значення за замовчуванням — можна не писати явно.
*/

class Product2 {
  public name: string;
  public price: number;

  constructor(name: string, price: number) {
    this.name = name;
    this.price = price;
  }

  public getInfo(): string {
    return `${this.name} — ${this.price} грн`;
  }
}

const product = new Product2('Laptop', 35000);
// console.log(product.name); // ✅ доступ ззовні
// console.log(product.getInfo()); // ✅ виклик ззовні
product.price = 32000; // ✅ зміна ззовні

// **2. private — приватний доступ**

/*
private — доступ тільки всередині класу.
Ззовні і у підкласах — TypeScript забороняє.
Використовується для захисту внутрішнього стану від прямої зміни.
*/

class BankAccount {
  constructor(
    public owner: string,
    private balance: number
  ) {}

  deposit(amount: number): void {
    if (amount <= 0) return;
    this.balance += amount;
  }

  withdraw(amount: number): boolean {
    if (amount > this.balance) return false;
    this.balance -= amount;
    return true;
  }

  getBalance(): number {
    return this.balance;
  }
}

const account = new BankAccount('Vitalii', 1000);

// console.log(account.getBalance());
account.deposit(500);
// console.log(account.getBalance());
account.withdraw(800);
// console.log(account.getBalance());
account.withdraw(1000);
// console.log(account.getBalance());

// account.balance = 5000; // ❌ ПОМИЛКА: Property 'balance' is private

// **3. protected — захищений доступ**

/*
protected — доступ всередині класу і у підкласах.
Ззовні — TypeScript забороняє.
Використовується коли підклас має розширювати поведінку батьківського класу.
*/

class Animal {
  public name: string;
  protected sound: string;

  constructor(name: string, sound: string) {
    this.name = name;
    this.sound = sound;
  }

  protected makeSound(): string {
    return `${this.name} каже: ${this.sound}`; // ✅ доступ всередині класу
  }
}

class Dog extends Animal {
  constructor(name: string) {
    super(name, 'Гав');
  }

  bark(): string {
    return this.makeSound(); // доступ у підкласі до protected методу
  }
}

const dog = new Dog('Шарік');

// console.log(dog);

// dog.sound; // ❌ ПОМИЛКА: Property 'sound' is protected
// dog.makeSound();

// **ВИСНОВКИ (Модифікатори доступу)**
/*
1. public — доступ звідусіль: всередині класу, підкласах, ззовні. Значення за замовчуванням.
2. private — доступ тільки всередині класу. Захищає внутрішній стан від прямої зміни ззовні.
3. protected — доступ всередині класу і підкласів. Ззовні — заборонено.
4. Модифікатори перевіряються тільки TypeScript — у рантаймі JS їх немає.
5. Короткий запис: модифікатор у параметрі constructor — поле оголошується автоматично.
6. Правило вибору: public — відкритий API класу, private — внутрішній стан, protected — для наслідування.
*/

// ===================================================================
// **Наслідування класів**
// ===================================================================

/*
Наслідування — механізм де підклас отримує поля і методи батьківського класу.
Синтаксис: class Child extends Parent
Підклас може розширювати і перевизначати поведінку батька.
*/

// **1. Використання super**

/*
super — посилання на батьківський клас.
super() у constructor підкласу — виклик constructor батька, обов'язковий перед this.
super.method() — виклик методу батька з підкласу.
*/

class Vehicle {
  constructor(
    public brand: string,
    public speed: number
  ) {}

  getInfo(): string {
    console.log('call getInfo from class Vehicle');
    return `${this.brand}, макс. швидкість: ${this.speed} км/год`;
  }
}

class Car extends Vehicle {
  constructor(
    brand: string,
    speed: number,
    public doors: number
  ) {
    super(brand, speed);
  }

  getInfo() {
    console.log('call getInfo from class Car');

    return `${super.getInfo()}, дверей: ${this.doors}`;
  }
}

const car = new Car('Audi', 260, 4);
// console.log(car.getInfo());

// **2. Перевизначення методів**
/*
Підклас може перевизначити метод батька — оголосити метод з тим самим іменем.
TypeScript перевіряє що сигнатура перевизначеного методу сумісна з батьківською.
super.method() — виклик оригінального методу батька з перевизначеного.
*/

class Notification {
  constructor(
    public title: string,
    public message: string
  ) {}

  send(): string {
    return `[${this.title}]: ${this.message}`;
  }
}

// ✅ Перевизначення — повністю нова реалізація

class EmailNotification extends Notification {
  constructor(
    title: string,
    message: string,
    public email: string
  ) {
    super(title, message);
  }

  send(): string {
    return `Email -> ${this.email} | ${super.send()}`; // ✅ super.send() — батьківська реалізація
  }
}

class UrgentNotification extends Notification {
  send(): string {
    return `🚨 ТЕРМІНОВО: ${super.send()}`; // ✅ додаємо до батьківської реалізації
  }
}

const email = new EmailNotification(
  'Замовлення',
  'Ваше замовлення відправлено',
  'test@gmail.com'
);

const urgent = new UrgentNotification('Помилка', 'Сервер недоступний');

// console.log(email.send());

// console.log(urgent.send());

// **3. Модифікатор protected**

/*
protected — поле або метод доступний всередині класу і у підкласах.
На відміну від private — підклас може читати і змінювати protected поля батька.
На відміну від public — ззовні доступ заборонений.
*/

class User1 {
  constructor(
    public name: string,
    protected role: string,
    private password: string
  ) {}

  protected getRole(): string {
    return this.role; // ✅ доступ до protected поля
  }

  public getName() {}
}

class AdminUser extends User1 {
  constructor(name: string, password: string) {
    super(name, 'admin', password);
  }

  getAdminInfo(): string {
    return `${this.name} — роль: ${this.role}`; // ✅ protected доступний у підкласі
    // return this.password; // ❌ ПОМИЛКА: private недоступний у підкласі
  }
}

const admin = new AdminUser('Ivan', 'secret');
// console.log(admin.getAdminInfo()); // ✅ "Ivan — роль: admin"
// admin.role;                     // ❌ ПОМИЛКА: protected — ззовні заборонено

// **ВИСНОВКИ (Наслідування класів)**
/*
1. extends — підклас отримує всі public і protected поля і методи батька.
2. super() у constructor підкласу — обов'язковий виклик до першого використання this.
3. super.method() — виклик методу батька з підкласу або перевизначеного методу.
4. Перевизначення методу — підклас оголошує метод з тим самим іменем і новою реалізацією.
5. protected — доступний у підкласах, private — тільки у класі де оголошено.
6. Ланцюжок наслідування — кожен рівень розширює попередній, методи доступні з будь-якого рівня.
*/
