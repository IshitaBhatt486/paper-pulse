export function formatK(n) {
  if (n >= 1000) {
    const v = Math.round((n / 1000) * 10) / 10;
    return `${v}`.replace(/\.0$/, "") + "k";
  }
  return String(n);
}

export function buildSnippet(paper, rank) {
  return [
    `#${rank} — ${paper.title}`,
    "",
    "Key questions this paper answers:",
    ...paper.questions.map((q) => `- ${q}`),
    "",
    `arXiv: https://arxiv.org/abs/${paper.arxivId}`,
  ].join("\n");
}

export function mockReply(paper, text) {
  const lower = text.toLowerCase();

  if (lower.includes("summar"))
    return `Here's the gist: ${paper.eli5}`;

  if (lower.includes("limitation") || lower.includes("weak") || lower.includes("downside"))
    return "The authors acknowledge the gains come with engineering caveats: custom kernels, specialized hardware, or training tricks not yet battle-tested at production scale. Treat the headline numbers as a strong early signal, not a guaranteed drop-in.";

  if (lower.includes("compar") || lower.includes("prior") || lower.includes("versus") || lower.includes(" vs"))
    return "Versus prior work, the headline win is efficiency: comparable or better quality at meaningfully lower memory and compute cost, traced back to the architectural change itself—not extra training data.";

  const match = paper.questions.find((q) =>
    lower.includes(q.toLowerCase().split(" ").slice(0, 4).join(" "))
  );
  if (match)
    return `Good question — that's central to this paper. Short version: ${paper.eli5.split(". ").slice(0, 2).join(". ")}.`;

  return `Right in this paper's wheelhouse. The core idea: ${paper.eli5}`;
}

export function relativeTime(date) {
  if (!date) return "…";
  const diffSec = Math.floor((Date.now() - new Date(date).getTime()) / 1000);
  if (diffSec < 60) return "Just now";
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  return `${Math.floor(diffSec / 3600)}h ago`;
}
