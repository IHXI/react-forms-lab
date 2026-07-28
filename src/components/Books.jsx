const Books = (props) => {
    return(
        <div >
            <h1>Books</h1>
            {props.books.map((book) => (
                <div className="book">
                    <p><strong>{book.title}</strong></p>
                    <br />
                    <br />
                    <p>by {book.author}</p>
                </div>
            ))}
        </div>
    )
}

export default Books