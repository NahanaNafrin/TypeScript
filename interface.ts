// created an interface named Shape //
interface Shape {
    name: string;
    color: string;
    description: string;

    calculateArea(): number
}

// creating class Circle and implementing Shape //
class Circle implements Shape {
    name: string;
    color: string;
    description: string;

    private radius: number;

    constructor(_name:string, _color:string, _description:string, _radius: number)
    {
        this.name = _name;
        this.color = _color;
        this.description = _description;
        this.radius = _radius;
    }

    // ==  GETTER == //
    public get Radius(): number {
        return this.radius;
    }

    // ==  SETTER == //
    public set Radius(radius1: number){
        this.radius =  radius1;
    }
    
    // CALCULATING AREA //
    calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }
}

// creating class Rectangle and implementing Shape //
class Rectangle implements Shape {
    name: string;
    color: string;
    description: string;

    private length: number;
    private width: number;

    constructor(_name:string, _color:string, _description:string, _length:number, _width: number){
        this.name = _name;
        this.color = _color;
        this.description = _description;
        this.length = _length;
        this.width = _width;
    }

    // == GETTER LENGTH == //
    public get Length(): number {
        return this.length;
    }

    // == SETTER LENGTH == //
    public set Length(length_: number){
        this.length = length_;
    }

    // == GETTER WIDTH == //
    public get Width(): number{
       return this.width;
    }

    // == SETTER WIDTH == //
    public set Width(width_: number){
        this.width = width_
    }

    // CALCULATING AREA //
    calculateArea(): number {
        return this.length * this.width;
    }
}

// creating class object
const circle = new Circle("circle1","blue","round shape",4);

// USING GETTER //
circle.Radius = 6;

// USING GETTER //
console.log("Circle Radius:", circle.Radius);
console.log("Circle Name:", circle.name);
console.log("Circle Color:", circle.color);
console.log("Circle Description:", circle.description);
console.log("Circle Area:", circle.calculateArea());

// creating object of rectangle //
const rectangle = new Rectangle("Rectangle1","Red","Four-Sided shape",12,21)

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