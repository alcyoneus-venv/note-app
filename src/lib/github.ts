import { GITHUB_ACCOUNTS, type GithubAccount } from "@/lib/config"
import type { GithubProject } from "@/models/Project"

export type GithubAccountProjects = {
	account: GithubAccount
	projects: GithubProject[]
}

async function fetchGithubProjects(username: string): Promise<GithubProject[]> {
	try {
		const res = await fetch(
			`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
			{
				headers: { Accept: "application/vnd.github+json" },
				next: { revalidate: 3600 },
			},
		)

		if (!res.ok) {
			console.error(`Failed to fetch repositories for ${username}`)
			return []
		}

		const data: unknown = await res.json()
		if (!Array.isArray(data)) {
			return []
		}

		return (data as GithubProject[])
			.filter((project) => !project.fork)
			.sort(
				(a, b) =>
					new Date(b.updated_at).getTime() -
					new Date(a.updated_at).getTime(),
			)
	} catch (error) {
		console.error(`Failed to fetch repositories for ${username}`, error)
		return []
	}
}

export async function getGithubProjectsByAccount(): Promise<
	GithubAccountProjects[]
> {
	return Promise.all(
		GITHUB_ACCOUNTS.map(async (account) => ({
			account,
			projects: await fetchGithubProjects(account.username),
		})),
	)
}
