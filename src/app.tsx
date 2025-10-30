import { useCallback, useState } from "react";
import { client } from "./client";

export const App = () => {
	const [count, setCount] = useState(0);

	const login = useCallback(() => {
		client.api.login.post({ login: '', password: '' })
			.then(result => {
				result.data;
			});
	}, []);


	return (
		<button onClick={setCount.bind(null, v => v + 1)}>
			Clicks {count}
		</button>
	);
};