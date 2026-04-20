import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopNav from './components/TopNav';
import AddTodo from './components/AddTodo';
import ListTodos from './components/ListTodos';
import EditTodo from './components/EditTodo';
import ViewTodo from './components/ViewTodo';

function App() {
  return (
     <Router>
       <div className="App">
         <TopNav />

         <Routes>
          <Route path="/" element={<ListTodos/>}/>
          <Route path="edit/:id" element={<EditTodo/>}/>
          <Route path="/add" element={<AddTodo/>}/>
          <Route path="view/:id" element={<ViewTodo/>}/>
         </Routes>

       </div>
     </Router>
  );
}

export default App;
