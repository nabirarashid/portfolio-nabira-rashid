export interface NowEntry {
  title: string;
  /** Chip beside the year. Both are current, so this stays "currently". */
  status: string;
  description: string;
  link: string;
  linkLabel: string;
}

const now: NowEntry[] = [
  {
    title: "precedent",
    status: "currently",
    description:
      "an open source library that gives ai agents usable memory: find past runs that did the same thing, matched on behavior rather than wording.",
    link: "https://github.com/nabirarashid/precedent",
    linkLabel: "github",
  },
  {
    title: "rankllm",
    status: "currently",
    description:
      "an open source reranking library in jimmy lin's castorini group. working on reproducibility: what a benchmark number depends on besides the model.",
    link: "https://github.com/castorini/rank_llm",
    linkLabel: "github",
  },
];

export default now;
