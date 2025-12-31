// homework 1
class BankAccount {
  constructor(accountHHolder) {
    this.accountHHolder = accountHHolder;
    this.balance = 0;
  }
  deposit(amount) {
    if (amount > 0) {
      this.balance += amount;
      console.log(`Deposited: $${amount}. New balance: $${this.balance}`);
    }
  }

  withdraw(amount) {
    if (amount <= this.balance) {
      this.balance -= amount;
    } else {
      return "not enough balance";
    }
  }
  getBalance() {
    return `${this.accountHHolder}, your balance is $${this.balance}`;
  }
}

const david = new BankAccount("David");

david.deposit(500);
david.withdraw(200);
console.log(david.getBalance());

// homework 2
class Book {
  constructor(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = false;
  }

  read() {
    this.isRead = true;
  }
  getInfo() {
    if (this.isRead) {
      return `${this.title}, ${this.author}, ${this.pages} read`;
    } else {
      return `${this.title}, ${this.author}, ${this.pages} not read yet`;
    }
  }
}

const book1 = new Book("Rame", "Vinme", 300);
book1.read();
console.log(book1.getInfo());

// homework 3
class Pet {
  constructor(name, type) {
    this.name = name;
    this.type = type;
    this.energy = 100;
    this.hungerLevel = 0;
  }
  play() {
    this.energy -= 20;
    this.hungerLevel += 15;

    if (this.energy < 0) {
      this.energy = 0;
    }
    if (this.energy > 100) {
      this.energy = 100;
    }
    if (this.hungerLevel > 100) {
      this.hungerLevel = 100;
    }
  }

  eat() {
    this.hunger -= 30;
    this.energy + -19;

    if (this.hungerLevel < 0) {
      this.hungerLevel = 0;
    }
    if (this.hungerLevel > 100) {
      this.hungerLevel = 100;
    }
    if (this.energy > 100) {
      this.energy = 100;
    }
  }
  sleep() {
    this.energy += 50;
    if (this.energy > 100) {
      this.energy = 100;
    }
  }

  getStatus() {
    return `${this.name} the ${this.type} has ${this.energy} energy and a hunger level of ${this.hungerLevel}.`;
  }
}

const cat = new Pet("Buddy", "Dog");
cat.play();
cat.play();
cat.play();
cat.eat();
cat.sleep();
console.log(cat.getStatus());
