"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// creating class Circle and implementing Shape //
class Circle {
    name;
    color;
    description;
    radius;
    constructor(_name, _color, _description, _radius) {
        this.name = _name;
        this.color = _color;
        this.description = _description;
        this.radius = _radius;
    }
    // ==  GETTER == //
    get Radius() {
        return this.radius;
    }
    // ==  SETTER == //
    set Radius(radius1) {
        this.radius = radius1;
    }
    // CALCULATING AREA //
    calculateArea() {
        return Math.PI * this.radius * this.radius;
    }
}
// creating class Rectangle and implementing Shape //
class Rectangle {
    name;
    color;
    description;
    length;
    width;
    constructor(_name, _color, _description, _length, _width) {
        this.name = _name;
        this.color = _color;
        this.description = _description;
        this.length = _length;
        this.width = _width;
    }
    // == GETTER LENGTH == //
    get Length() {
        return this.length;
    }
    // == SETTER LENGTH == //
    set Length(length_) {
        this.length = length_;
    }
    // == GETTER WIDTH == //
    get Width() {
        return this.width;
    }
    // == SETTER WIDTH == //
    set Width(width_) {
        this.width = width_;
    }
    // CALCULATING AREA //
    calculateArea() {
        return this.length * this.width;
    }
}
// creating class object
const circle = new Circle("circle1", "blue", "round shape", 4);
// USING GETTER //
circle.Radius = 6;
// USING GETTER //
console.log("Circle Radius:", circle.Radius);
console.log("Circle Name:", circle.name);
console.log("Circle Color:", circle.color);
console.log("Circle Description:", circle.description);
console.log("Circle Area:", circle.calculateArea());
// creating object of rectangle //
const rectangle = new Rectangle("Rectangle1", "Red", "Four-Sided shape", 12, 21);
// USING GETTER //
rectangle.Length = 5;
rectangle.Width = 5;
// USING SETTER //
console.log("\nRectangle Name:", rectangle.name);
console.log("Rectangle Color:", rectangle.color);
console.log("Rectangle Description:", rectangle.description);
console.log("Rectangle Length:", rectangle.Length);
console.log("Recttangle Width :", rectangle.Width);
console.log("Rectangle Area:", rectangle.calculateArea());
//# sourceMappingURL=interface.js.map