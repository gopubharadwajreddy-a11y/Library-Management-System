import React from "react";

function LibraryDashboard({ books }) {

  const totalBooks =
    books.length;

  const genres =
    [...new Set(

      books.map(

        (book) =>
          book.genre

      )

    )].length;

  return (

    <div className="dashboard">

      <div className="card">

        Total Books

        <h2>
          {totalBooks}
        </h2>

      </div>

      <div className="card">

        Genres

        <h2>
          {genres}
        </h2>

      </div>

    </div>

  );
}

export default LibraryDashboard;