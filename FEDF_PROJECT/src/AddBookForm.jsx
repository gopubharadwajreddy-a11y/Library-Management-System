import React, { useState } from "react";

function AddBookForm({ onAdd }) {

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("Fantasy");
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title || !author || !content) {
      alert("Fill all fields");
      return;
    }

    onAdd({
      title,
      author,
      genre,
      content
    });

    setTitle("");
    setAuthor("");
    setContent("");
  }

  return (
    <form onSubmit={handleSubmit}>

      <input
        placeholder="Book Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Author Name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />

      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      >
        <option>Fantasy</option>
        <option>Biography</option>
        <option>Self Help</option>
      </select>

      <textarea
        placeholder="Enter Book Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button>Add Book</button>

    </form>
  );
}

/* THIS bracket is important */
export default AddBookForm;