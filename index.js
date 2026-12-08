const log = console.log.bind()

class User{
    constructor(name, age){
        this.name = name
        this.age = age
    }
    getName(){
        return this.name
    }
}
var user = new User("Иван", 25)
log(user)
var user = new User("Ваня", 21)
log(user)
var user = new User("Александр", 36)
log(user)

class Car {
  constructor(brand, model, year, color) {
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.color = color;
  }

  getCarBrand() {
    return this.brand;
  }

  getCarColor() {
    return this.color;
  }

  getCarAll(){
    return (`Марка: ${this.brand}\nМодель: ${this.model}\nЦвет: ${this.color}\nГод: ${this.year}`)
  }
}


const car = new Car("Mercedes", "S500", 2026, "Black");
console.log(car);

const car1 = new Car("BMW", "M5", 2015, "Black");
console.log(car1);

const car2 = new Car("LADA", "PRIORA", 2013, "White");
console.log(car2);

const car3 = new Car("Bugatti", "Chiron", 2015, "Black");
console.log(car3);

log(car.getCarColor())
log(car.getCarBrand()); 
log(car.getCarAll());