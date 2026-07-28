// src/App.jsx
import { useState } from 'react';
import './App.css'
import Form from './components/Form'
import Books from './components/Books';

const App = () => {
  const [books, setBooks] = useState([])

  return (
    <div >
    <Form books={books} setBooks={setBooks}/>

    <Books books = {books}/>
    </div>
  )
};

export default App;
