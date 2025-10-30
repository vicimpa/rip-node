import { treaty } from "@elysiajs/eden";
import { Api } from "../api";

export const client = treaty<Api>('/');