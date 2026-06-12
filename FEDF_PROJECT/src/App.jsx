import React, { useState, useEffect } from "react";

import AddBookForm from "./AddBookForm";
import BookList from "./BookList";
import LibraryDashboard from "./LibraryDashboard";

import { initialBooks } from "./data";

import "./styles.css";

function App() {

  const [books, setBooks] = useState(() => {

    const savedBooks =
      localStorage.getItem("libraryBooks");

    return savedBooks
      ? JSON.parse(savedBooks)
      : initialBooks;
  });


  const [search, setSearch] = useState("");

  const [filter, setFilter] =
    useState("All");


  useEffect(() => {

    localStorage.setItem(

      "libraryBooks",

      JSON.stringify(books)

    );

  }, [books]);


  function addBook(newBook) {

    const exists = books.find(

      (book) =>

        book.title.toLowerCase()

        ===

        newBook.title.toLowerCase()

    );

    if (exists) {

      alert("Book already exists");

      return;
    }

    setBooks([

      ...books,

      {
        ...newBook,
        id: Date.now()
      }

    ]);
  }


  function deleteBook(id) {

    setBooks(

      books.filter(

        (book) =>
          book.id !== id
      )

    );
  }


  const filteredBooks = books.filter(

    (book) => {

      const matchesSearch =

        book.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          );

      const matchesFilter =

        filter === "All"

        ||

        book.genre === filter;

      return (

        matchesSearch

        &&

        matchesFilter

      );
    }

  );


  return (

    <div className="container">

      <h1>
        Digital Library Management
      </h1>

      <LibraryDashboard books={books} />

      <AddBookForm onAdd={addBook} />

      <div className="searchSection">

        <input

          type="text"

          placeholder="Search books..."

          value={search}

          onChange={(e) =>
            setSearch(e.target.value)
          }

        />

        <select

          value={filter}

          onChange={(e) =>
            setFilter(e.target.value)
          }

        >

          <option>All</option>
          <option>Fantasy</option>
          <option>Biography</option>
          <option>Self Help</option>

        </select>

      </div>

      <BookList

        books={filteredBooks}

        onDelete={deleteBook}

      />

    </div>

  );
}

export default App;