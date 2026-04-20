import {useEffect, useState} from "react";
import {useNavigate, useParams} from "react-router-dom";
import axios from "axios";

const EditTodo=()=>{
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const navigate = useNavigate();
	const {id} = useParams();


	useEffect(() => {
		fetchTodo()
	}, []);

	const fetchTodo = async () => {
		try {
			const response = await axios.get('http://localhost:3004/todos/'+ id);
			setDescription(response.data.description);
			setTitle(response.data.title);
		} catch (error) {
			console.error('Error getting todo: ', error);
		}
	}

	const handleSubmit = async (e) => {
		e.preventDefault();
		try {
			const response = await axios.put('http://localhost:3004/todos/'+id, {title, description})

			navigate('/');
		} catch (e) {
			console.error('Error editing todo: ', e);
		}
	}

	return (
		<div className={'container'}>
			<h2>Edit ToDo</h2>
			<form onSubmit={handleSubmit}>
				<label>Title:</label>
				<input id={"todotitle"} type="text" value={title} aria-required={"true"} onChange={(e) => setTitle(e.target.value)} required className={'form-control'}/>
				<br/>
				<label>ToDo Description:</label>
				<textarea id={"todotext"} rows={"10"} value={description} onChange={(e) => setDescription(e.target.value)} required className={'form-control'}/>
				<br/>
				<button id='submitEdit' type={'submit'} className={'btn btn-success'}>Submit</button>
			</form>
		</div>
	)
}

export default EditTodo;
