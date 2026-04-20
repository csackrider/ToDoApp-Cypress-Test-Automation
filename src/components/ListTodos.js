import {useEffect, useState} from "react";
import axios from 'axios';
import {Link} from "react-router-dom";

const ListTodos = () => {
	const [todos, setTodos] = useState([]);
	useEffect(() => {
		fetchTodos()
	}, []);

	const fetchTodos = async () => {
		try {
			const response = await axios.get('http://localhost:3004/todos');
			setTodos(response.data);
		} catch (error) {
			console.error('Error getting todos: ', error);
		}
	}

	const onDelete = async (id) => {
		try {
			axios.delete(`http://localhost:3004/todos/${id}`)
				.then(() => {
					fetchTodos();
				})
		} catch (e) {
			console.error('Error deleting todo: ', e);
		}
	}
	return (
		<div><h2>List of ToDos</h2>
			<table id={"todos"}>
				{todos.map((todo) => (
					<tr key={todo.id}>
						<td id={"todotitle_"+todo.id}>
							{todo.title}
						</td>
						<td>
							<Link className={'btn btn-success'} id={'view_'+todo.id} to={`/view/${todo.id}`}>View</Link>
						</td>
						<td>
							<Link className={'btn btn-warning'} id={'edit_'+todo.id} to={`/edit/${todo.id}`}>Edit</Link>
						</td>
						<td>
							<Link className={'btn btn-danger'}id={'delete_'+todo.id} onClick={() => onDelete(todo.id)} >Delete</Link>
						</td>
					</tr>
				))}
			</table>
		</div>
	)

}
export default ListTodos;
