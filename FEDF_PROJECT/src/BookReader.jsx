import React from "react";

function BookReader({ book, onClose }) {
  return (
    <div className="modal">
      <div className="readerBox">

        <h2>{book.title}</h2>

        <button onClick={onClose}>
          Close
        </button>

        <hr />

        <p
          style={{
            lineHeight: "30px",
            fontSize: "18px",
            whiteSpace: "pre-line"
          }}
        >
          {book.content}
        </p>

      </div>
    </div>
  );
}

export default BookReader;