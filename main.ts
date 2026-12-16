import { readFileSync } from "node:fs";

type Entry = { account: string; bounty: string; posts: string[] };
const entry = JSON.parse(readFileSync(new URL("./POSTS.json", import.meta.url), "utf8")) as Entry;
console.log(`${entry.account} entered ${entry.bounty} with ${entry.posts.length} posts:`);
for (const post of entry.posts) console.log(post);
