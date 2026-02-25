import type { TRPCRouterRecord } from "@trpc/server";
import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "./init";

const todos = [
	{ id: 1, name: "Get groceries" },
	{ id: 2, name: "Buy a new phone" },
	{ id: 3, name: "Finish the project" },
];

const todosRouter = {
	list: publicProcedure.query(() => todos),
	add: publicProcedure
		.input(z.object({ name: z.string() }))
		.mutation(({ input }) => {
			const newTodo = { id: todos.length + 1, name: input.name };
			todos.push(newTodo);
			return newTodo;
		}),
} satisfies TRPCRouterRecord;

interface RedditPost {
	id: string;
	title: string;
	url: string;
	author: string;
	subreddit_name_prefixed: string;
	permalink: string;
	created_utc: number;
	selftext: string;
	num_comments: number;
	score: number;
}

interface RedditApiResponse {
	data: {
		children: Array<{
			data: RedditPost;
		}>;
	};
}

const redditRouter = {
	getFeed: publicProcedure.query(async () => {
		const response = await fetch(
			"https://www.reddit.com/domain/old.reddit.com/.json",
			{
				headers: {
					"User-Agent": "MyBot/1.0",
				},
			},
		);

		if (!response.ok) {
			throw new Error(
				`Failed to fetch Reddit data: ${response.status} ${response.statusText}`,
			);
		}

		const json = (await response.json()) as RedditApiResponse;

		const posts = json.data.children.map((child) => ({
			id: child.data.id,
			title: child.data.title,
			url: child.data.url,
			author: child.data.author,
			subreddit_name_prefixed: child.data.subreddit_name_prefixed,
			permalink: child.data.permalink,
			created_utc: child.data.created_utc,
			selftext: child.data.selftext,
			num_comments: child.data.num_comments,
			score: child.data.score,
		}));

		return posts;
	}),
} satisfies TRPCRouterRecord;

export const trpcRouter = createTRPCRouter({
	todos: todosRouter,
	reddit: redditRouter,
});
export type TRPCRouter = typeof trpcRouter;
