let books = [
    {
        name: "Atomic Habits",
        author: "James Clear"
    },

    {
        name: "Wings of Fire",
        author: "A.P.J Abdul Kalam"
    },

    {
        name: "Harry Potter",
        author: "J.K Rowling"
    },

    {
        name: "The Alchemist",
        author: "Paulo Coelho"
    }
];

function displayBooks() {

    let table = document.getElementById("bookList");

    table.innerHTML = "";

    books.forEach((book, index) => {

        let row = `
            <tr>
                <td>${book.name}</td>
                <td>${book.author}</td>

                <td>
                    <button onclick="deleteBook(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;

        table.innerHTML += row;
    });
}

displayBooks();

function addBook() {

    let bookName =
        document.getElementById("bookName").value;

    let authorName =
        document.getElementById("authorName").value;

    if(bookName === "" || authorName === ""){

        alert("Please fill all fields");
        return;
    }

    books.push({
        name: bookName,
        author: authorName
    });

    displayBooks();

    document.getElementById("bookName").value = "";
    document.getElementById("authorName").value = "";
}

function deleteBook(index){

    books.splice(index, 1);

    displayBooks();
}

function searchBook(){

    let input =
        document.getElementById("searchInput")
        .value
        .toLowerCase();

    let rows =
        document.querySelectorAll("#bookList tr");

    rows.forEach((row) => {

        let bookName =
            row.cells[0].innerText.toLowerCase();

        if(bookName.includes(input)){

            row.style.display = "";
        }
        else{

            row.style.display = "none";
        }
    });
}