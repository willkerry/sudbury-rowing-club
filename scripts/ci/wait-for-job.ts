import { setTimeout } from "node:timers/promises";

type Job = {
  conclusion: string | null;
  html_url: string;
  name: string;
  status: string;
};

const [name] = process.argv.slice(2);

if (!name) {
  throw new Error("Usage: wait-for-job.ts <job name>");
}

const { GITHUB_API_URL, GITHUB_REPOSITORY, GITHUB_RUN_ID, GITHUB_TOKEN } =
  process.env;

// `filter=latest` keeps a passed job from an earlier attempt when only this job is re-run.
const url = `${GITHUB_API_URL}/repos/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}/jobs?filter=latest&per_page=100`;

const findJob = async () => {
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${GITHUB_TOKEN}`,
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });

  if (response.status >= 500) {
    console.log(`GitHub API returned ${response.status}, retrying`);

    return;
  }

  if (!response.ok) {
    throw new Error(`GitHub API ${response.status}: ${await response.text()}`);
  }

  const { jobs } = (await response.json()) as { jobs: Job[] };
  const job = jobs.find((candidate) => candidate.name === name);

  if (!job) {
    throw new Error(`No job named "${name}" in this run`);
  }

  return job;
};

console.log(`Waiting for "${name}"`);

for (;;) {
  const job = await findJob();

  if (job?.status === "completed") {
    if (job.conclusion !== "success") {
      console.log(
        `::error::"${name}" ended with ${job.conclusion}: ${job.html_url}`,
      );
      process.exit(1);
    }

    console.log(`"${name}" passed`);
    break;
  }

  await setTimeout(5000);
}
