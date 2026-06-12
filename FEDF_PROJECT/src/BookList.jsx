import React, { useState } from "react";

import BookRow from "./BookRow";
import BookReader from "./BookReader";

function BookList({

  books,

  onDelete

}) {

  const [selectedBook,
         setSelectedBook]

         = useState(null);

  return (

    <div>

      {

        books.map((book) => (

          <BookRow

            key={book.id}

            book={book}

            onDelete={onDelete}

            onRead={(book) =>
              setSelectedBook(book)
            }

          />

        ))

      }

      {

        selectedBook && (

          <BookReader

            book={selectedBook}

            onClose={() =>
              setSelectedBook(null)
            }

          />

        )

      }

    </div>

  );
}

export default BookList;