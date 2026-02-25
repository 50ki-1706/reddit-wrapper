import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowBigUp, MessageSquare } from "lucide-react";
import { useTRPC } from "@/integrations/trpc/react";
import { formatRelativeTime } from "@/lib/utils";

export const Route = createFileRoute("/")({ component: RedditTimeline });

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

function RedditTimeline() {
	const trpc = useTRPC();
	const {
		data: posts,
		isLoading,
		error,
	} = useQuery(trpc.reddit.getFeed.queryOptions());

	if (isLoading) {
		return (
			<div className="min-h-screen bg-slate-900">
				<div className="max-w-3xl mx-auto px-4 py-8">
					<div className="flex items-center justify-center py-20">
						<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
					</div>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="min-h-screen bg-slate-900">
				<div className="max-w-3xl mx-auto px-4 py-8">
					<div className="text-center py-20">
						<p className="text-red-400 text-lg">Failed to load Reddit feed</p>
						<p className="text-gray-500 mt-2">{error.message}</p>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-slate-900">
			<div className="max-w-3xl mx-auto px-4 py-8">
				<h1 className="text-3xl font-bold text-white mb-8 text-center">
					Reddit Timeline
				</h1>

				<div className="space-y-4">
					{posts?.map((post: RedditPost) => (
						<article
							key={post.id}
							className="bg-slate-800 rounded-lg p-4 border border-slate-700 hover:border-slate-600 transition-colors"
						>
							<div className="flex gap-4">
								{/* Score */}
								<div className="flex flex-col items-center gap-1 min-w-[60px]">
									<ArrowBigUp className="w-6 h-6 text-gray-400" />
									<span className="text-sm font-semibold text-gray-300">
										{post.score}
									</span>
								</div>

								{/* Content */}
								<div className="flex-1 min-w-0">
									{/* Title */}
									<a
										href={post.url}
										target="_blank"
										rel="noopener noreferrer"
										className="text-lg font-semibold text-cyan-400 hover:text-cyan-300 transition-colors block mb-2"
									>
										{post.title}
									</a>

									{/* Selftext preview */}
									{post.selftext && (
										<p className="text-gray-400 text-sm mb-3 line-clamp-2">
											{post.selftext}
										</p>
									)}

									{/* Meta info */}
									<div className="flex items-center gap-3 text-sm text-gray-500 flex-wrap">
										<span className="text-gray-400">
											Posted by{" "}
											<a
												href={`https://reddit.com/user/${post.author}`}
												target="_blank"
												rel="noopener noreferrer"
												className="hover:text-cyan-400 transition-colors"
											>
												u/{post.author}
											</a>
										</span>
										<span>•</span>
										<a
											href={`https://reddit.com${post.permalink}`}
											target="_blank"
											rel="noopener noreferrer"
											className="hover:text-cyan-400 transition-colors"
										>
											{post.subreddit_name_prefixed}
										</a>
										<span>•</span>
										<span>{formatRelativeTime(post.created_utc)}</span>
										<span>•</span>
										<div className="flex items-center gap-1">
											<MessageSquare className="w-4 h-4" />
											<span>{post.num_comments} comments</span>
										</div>
									</div>
								</div>
							</div>
						</article>
					))}
				</div>
			</div>
		</div>
	);
}
