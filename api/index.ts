import Elysia, { t } from "elysia";

const api = new Elysia({ prefix: '/api' })
	.get('/test', { hello: 'world!' })
	.post('/login', async ({ body }) => {
		console.log('Login', body);
		return 'Ok';
	}, {
		body: t.Object({
			login: t.String(),
			password: t.String(),
		}),
		response: t.String()
	})
	.ws('/ws', {
		open() {
			console.log('Connected');
		},
		message(_, msg) {
			console.log('Message', msg);
		},
		close() {
			console.log('Disconnected');
		}
	});

export type Api = typeof api;

export default api;