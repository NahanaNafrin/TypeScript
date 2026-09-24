type BookData = {
    title: string;
    author: string;
    publicationYear?: string;
}

class Book {
    title: string;
    author: string;
    price: number;
    quantityAvailable: number;
    

    constructor(_title:string , _author:string, _price:number , _quantityAvailable:number){
        this.title = _title;
        this.author = _author;
        this.price = _price;
        this.quantityAvailable = _quantityAvailable;
        
    }
}
const book1: BookData = {
    title: "Atomic Habits",
    author: "James Clear",
    publicationYear: "1998"
} ;

const book2: BookData = {
    title: "The Kite Runner",
    author: "Khaled Hosseini"
};

const books: Book[] =[
    new Book(book1.title,book1.author,250,5),
    new Book(book2.title,book2.author,200,10),
    new Book("Dracula","John",290,15)
];

console.log(books)




