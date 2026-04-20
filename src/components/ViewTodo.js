import {useEffect, useState} from "react";
import { useParams} from "react-router-dom";
import axios from "axios";

const ViewTodo = () => {

	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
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

	return(
		<div>
			<h2 id={"todoTitle"}>{title}</h2>
			<p id={"todoDescription"}>{description}</p>
		</div>
	)
}
export default ViewTodo;
