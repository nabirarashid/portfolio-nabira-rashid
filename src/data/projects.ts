export interface Project {
  title: string;
  description: string;
  link: string;
  techStack: string[];
  details: string;
  /** Optional accolade, stamped at the top right of the card. Kept short:
      it is a mark on a menu item, not a second description. */
  tag?: string;
}

const projects: Project[] = [
  {
    title: "precedent",
    description: "an open source tool that searches agent runs by what the agent did, not how the log is worded.",
    link: "https://github.com/nabirarashid/precedent",
    tag: "currently building",
    techStack: ["python", "numpy", "scipy", "scikit-learn", "pytest"],
    details: `turns each run into a structural signature, then finds the past runs that behaved the same way.`,
  },
  {
    title: "mr. goose",
    description: "a vscode extension that guides coders with humor and hints.",
    link: "https://dorahacks.io/buidl/26391/",
    tag: "1st place · jamhacks",
    techStack: [
      "typescript",
      "vscode api",
      "elysiajs",
      "bun",
      "docker",
      "websockets",
    ],
    details: `an animated goose that reacts to your code, drops hints, and makes debugging less lonely.`,
  },
  {
    title: "homegrown",
    description: "swiped local, supported community.",
    techStack: ["react", "typescript", "tailwindcss", "firebase", "firestore"],
    link: "https://github.com/nabirarashid/homegrown-new",
    tag: "900+ users · house of commons",
    details: `swiped through 150+ local shops and restaurants. the likes turned into recommendations that kept money nearby.`,
  },
  {
    title: "snapquest",
    description: "location-based photography prompts and submissions.",
    link: "https://github.com/nabirarashid/snapquest",
    tag: "best domain name · uofthacks",
    techStack: [
      "oracle cloud",
      "mongodb",
      "tailwindcss",
      "bun",
      "mapbox",
      "auth0",
    ],
    details: `generates photo prompts tied to where you are, then collects the shots people take chasing them.`,
  },
  {
    title: "grandma's bakery",
    description: "an agent-based simulation of a bakery price war.",
    link: "https://github.com/nabirarashid/grandma-socratica",
    tag: "socratica x ramp buildathon",
    techStack: ["python", "fastapi", "numpy", "pydantic", "react", "typescript", "mantine"],
    details: `400 heterogeneous agents pick a shop each day while the rival reprices on lagged prices with a cost floor.`,
  },
  {
    title: "darwin",
    description: "an agentic optimizer for cad parts, driven by live simulation.",
    link: "https://github.com/nabirarashid/calhacks-2026",
    tag: "cal hacks",
    techStack: ["python", "fastapi", "onshape api", "aerosandbox", "neuralfoil", "react", "websockets", "openrouter"],
    details: `rebuilds an onshape wing from its parameters, scores each hypothesis with a 15 ms vortex-lattice sim, and writes the winner back.`,
  },
  {
    title: "segmentation registration research",
    description: "an ablation study on medical image registration.",
    link: "https://github.com/nabirarashid/medical-image-registration-ablation",
    techStack: ["python", "pytorch", "numpy", "scipy", "nibabel", "wandb"],
    details: `ablation on oasis brain mri, separating architecture from regularization. 25.8% relative mse improvement, 99% fewer implausible deformations.`,
  },
];

export default projects;
