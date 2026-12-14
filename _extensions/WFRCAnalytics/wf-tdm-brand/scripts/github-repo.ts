// Post-render script: points the GitHub menu at the repository the site is built from.
//
// wf-tdm-shared.yml adds a GitHub menu to every site's navbar, written with placeholder links:
//   https://github.com/WFRCAnalytics#wf-tdm-repo              becomes  https://github.com/<owner>/<repo>
//   https://github.com/WFRCAnalytics#wf-tdm-repo-issues       becomes  https://github.com/<owner>/<repo>/issues/new
//   https://github.com/WFRCAnalytics#wf-tdm-repo-discussions  becomes  https://github.com/<owner>/<repo>/discussions/new/choose
// and the "Ask a Question" item is removed when the repository does not have Discussions turned on.
//
// The repository is found from GITHUB_REPOSITORY (set in GitHub Actions), otherwise from the git remote
// `origin`. If neither is available, the links stay on the organization page and the question item is
// removed, so nothing is ever wrong, only less specific. `quarto preview` does not run post-render
// scripts, so a preview shows those organization links until the next `quarto render`.
//
// A site whose repository is private (so the public would get a 404) sets WF_TDM_GITHUB_MENU in its
// `_environment` file (Quarto reads it on every render):
//   repo  (default)  the menu points at the site's repository, as above
//   org              the menu stays on the organization page; no repository lookup
//   none             the menu is removed
//
// Quarto runs this with its built-in Deno; there is nothing to install. Needs git only for the remote lookup.

const ORG = "https://github.com/WFRCAnalytics";
const files = (Deno.env.get("QUARTO_PROJECT_OUTPUT_FILES") ?? "")
  .split(/\r?\n/)
  .filter((f) => f.endsWith(".html"));

async function gitRemote(): Promise<string> {
  try {
    const out = await new Deno.Command("git", {
      args: ["config", "--get", "remote.origin.url"],
      stdout: "piped",
      stderr: "null",
    }).output();
    return out.success ? new TextDecoder().decode(out.stdout).trim() : "";
  } catch {
    return "";
  }
}

// "owner/repo" from GITHUB_REPOSITORY, or from https://github.com/owner/repo(.git), git@github.com:owner/repo.git
async function findRepo(): Promise<string | undefined> {
  const env = Deno.env.get("GITHUB_REPOSITORY") ?? "";
  if (/^[^/\s]+\/[^/\s]+$/.test(env)) return env;
  const m = (await gitRemote()).match(/github\.com[:/]+([^/\s]+)\/([^/\s]+?)(?:\.git)?\/?$/);
  return m ? `${m[1]}/${m[2]}` : undefined;
}

async function hasDiscussions(repo: string): Promise<boolean> {
  const headers: Record<string, string> = { "User-Agent": "wf-tdm-brand", Accept: "application/vnd.github+json" };
  const token = Deno.env.get("GITHUB_TOKEN") ?? Deno.env.get("GH_TOKEN");
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, { headers, signal: AbortSignal.timeout(4000) });
    return res.ok ? (await res.json()).has_discussions === true : false;
  } catch {
    return false; // offline, private without a token, or rate limited: leave the item out
  }
}

const mode = (Deno.env.get("WF_TDM_GITHUB_MENU") ?? "repo").trim().toLowerCase();
const repo = mode === "repo" ? await findRepo() : undefined;
const url = repo ? `https://github.com/${repo}` : undefined;
const discussions = repo ? await hasDiscussions(repo) : false;
if (mode === "none") console.log("github menu: removed (WF_TDM_GITHUB_MENU=none)");
else if (mode === "org") console.log("github menu: organization page (WF_TDM_GITHUB_MENU=org)");
else console.log(`github menu: ${url ?? "no repository found, links stay on the organization page"}` +
  (url ? (discussions ? " (Discussions on)" : " (Discussions off or unknown: no question item)") : ""));

// The whole menu: Quarto's navbar tool dropdown whose toggle is titled "GitHub".
const githubMenu = /<div class="dropdown">\s*<a[^>]*title="GitHub"[^>]*>[\s\S]*?<\/ul>\s*<\/div>/g;

const questionItem = /<li>\s*<a[^>]*#wf-tdm-repo-discussions"[^>]*>[\s\S]*?<\/a>\s*<\/li>/g;

for (const file of files) {
  let html: string;
  try {
    html = await Deno.readTextFile(file);
  } catch {
    continue;
  }
  if (!html.includes("#wf-tdm-repo")) continue;
  let out = discussions ? html : html.replace(questionItem, "");
  if (mode === "none") {
    out = out.replace(githubMenu, "");
  } else if (url) {
    out = out
      .replaceAll(`${ORG}#wf-tdm-repo-issues`, `${url}/issues/new`)
      .replaceAll(`${ORG}#wf-tdm-repo-discussions`, `${url}/discussions/new/choose`)
      .replaceAll(`${ORG}#wf-tdm-repo`, url);
  } else {
    out = out.replaceAll(/#wf-tdm-repo(-issues|-discussions)?/g, "");
  }
  if (out !== html) await Deno.writeTextFile(file, out);
}
