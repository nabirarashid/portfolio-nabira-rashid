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
      "an open source reranking library in jimmy lin's castorini group. a model sees a set of results together and puts the ones that answer the query on top. i work on how much of a benchmark score is the model and how much is the way it was measured.",
    link: "https://github.com/castorini/rank_llm",
    linkLabel: "github",
  },
];

export default now;
