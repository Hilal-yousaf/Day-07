// // Activity 1: Object Creation and Access

// // Task 1: Create an object representing a book with properties like title, author, and year, and log the object to the console.

// const book = {
//     title : "The Great Leader.",
//     author : "Hilal",
//     year : 2025,
//     bookdetails : function() {
//         return `${this.title} by ${this.author}`;
//     } 
// } ;

// // console.log(book);


// // // Task 2: Access and log the title and author properties of the book object.

// // console.log(`Book Title is ${book.title} THe auther is ${book.author} .`);




// // Activity 2: Object Methods

// // Task 3: Add a method to the book object that returns a string with the book's title and author, and log the result of calling this method.


// console.log(book.bookdetails());







// Task 4: Add a method to the book object that takes a parameter (year) and updates the book's year property, then log the updated object.

const book = {
    title : "The Great Leader.",
    author : "Hilal",
    year : 2025,
    bookUpdateYear : function(newyear) {
        this.year = newyear ;
    } 
} ;

book.newyear = 2024;

console.log(book.newyear);



