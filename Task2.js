// Activity 3: Nested Objects

// Task 5: Create a nested object representing a library with properties like name and books (an array of book objects), and log the library object to the console.

// const library = {
//     name : "Kust Library",
//     books : [
//         {title : "The great leader", year : 2020},
//         {title : "Anything", year : 2021},
//         {title : "Nothins" , year: 2020}
//     ]
// }

// // console.log(library);

// // Task 6: Access and log the name of the library and the titles of all the books in the library.

// console.log(library.name);

// // library.books.forEach(element => {
// //   console.log(`title :: ${element.title}`);
// // });

// library.books.forEach((book, index) => {
//     console.log(`Task 6 - Book ${index + 1} Title:`, book.title);
// });

// Activity 4: The this Keyword

// Task 7: Add a method to the book object that uses the this keyword to return a string with the book's title and year, and log the result of calling this method.

const library = {
  name: "Kust Library",
  books: [
    { title: "The great leader" }, // 1 object
    { year: 2000 }, // 2 object
    { month: "september" }, // 3 object
  ],
};

// // console.log(library.books[1]);
library.books.forEach((element) => {
  console.log(element);
});


