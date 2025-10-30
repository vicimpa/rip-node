import api from "./api";
import indexPage from "./src/index.html";
import Elysia from "elysia";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia({ serve: { development: true } })
	.use(openapi())
	.use(api)
	.get('/*', indexPage)
	.listen(3000);

console.log(`🚀 Starting ${app.server?.url}`);