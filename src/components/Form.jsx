import { useState } from "react";

const Form = (props) => {
    const initialState = {
        title: '',
        author: ''
    }
    const [formData, setFormData] = useState(initialState)

    const handleChange = (event) => {
        setFormData({...formData, [event.target.name]: event.target.value})

    }
    const handleSubmit = (event) => {
        event.preventDefault()
        const newBook = {
            ...formData, id: crypto.randomUUID()
        }
        props.setBooks([...props.books, newBook])
        setFormData(initialState)
        console.log(formData)
    }

    return(
        <div className="formDiv">
            <h1>My Bookshelf</h1>
            <form onSubmit={handleSubmit} className="inputForm">
            <h1>Add a Book</h1>
            Title: 
            <input type="text" name="title" onChange={handleChange} value={formData.title} />
            Author:
            <input type="text" name="author" onChange={handleChange} value={formData.author} />
            <br />
            <button onChange={handleChange}>Add book</button>
            </form>
        </div>
    )
}
export default Form