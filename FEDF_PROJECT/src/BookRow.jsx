import React from "react";

function BookRow({

  book,

  onDelete,

  onRead

}) {

  return (

    <div className="bookRow">

      <div>

        <h3>
          📚 {book.title}
        </h3>

        <p>
          {book.author}
        </p>

        <small>
          {book.genre}
        </small>

      </div>

      <div>

        <button

          onClick={() =>
            onRead(book)
          }

        >
          Read Book
        </button>

        <button

          onClick={() =>
            onDelete(book.id)
          }

        >
          Delete
        </button>

      </div>

    </div>

  );
}

export default BookRow;