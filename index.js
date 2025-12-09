var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Car Engine started");
    };
    return Car;
}());
var myCar = new Car("Toyota", "2025", 2025);
myCar.start();
