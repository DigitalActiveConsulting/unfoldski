addDrawing({
 "id": "how-this-skill-works",
 "title": "How this skill works",
 "version": "1",
 "goal": "See what the agent does, and change it if you want.",
 "limits": "The agent always asks before it copies, builds or deletes anything.",
 "decisions": [],
 "questions": [],
 "charts": [
  {
   "name": "From question to result",
   "about": "The main ways to use the skill. Each box with double side walls has its own chart.",
   "evidence": {
    "checked": "2026-12-23",
    "how": "Taken from the instructions of this skill.",
    "unknown": "",
    "sources": [
     {
      "part": "U",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "ST",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "W",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "MK",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "HP",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "I",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "BM",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "N",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "T",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "H",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "CS",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     },
     {
      "part": "F",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Start here",
      "checked": "2026-12-23"
     }
    ],
    "stale": []
   },
   "legend": [
    [
     "start or end",
     "Start or end"
    ],
    [
     "question",
     "A question that decides the path"
    ],
    [
     "step",
     "A step. The label starts with who does it"
    ],
    [
     "own chart",
     "A bigger part with its own chart"
    ],
    [
     "arrow",
     "What happens next"
    ]
   ],
   "current": "flowchart TD\n U([You ask for Unfoldski]) --> ST[[Agent gets the studio ready]]\n ST --> W{What did you ask for?}\n W -->|something to draw| MK[[Agent makes a drawing]]\n MK --> HP[[You give notes]]\n HP --> I[You copy the Implement prompt and paste it]\n I --> BM[[Agent builds and checks]]\n BM --> N([You see what was built, and Current is up to date])\n W -->|check| T[[Agent keeps Current true]]\n T --> H([You hear what changed])\n W -->|another way of working| CS[[You change how the skill works]]\n CS --> F([Agent follows your rule from now on])\n",
   "steps": []
  },
  {
   "name": "What is in the skill",
   "about": "What you installed, and what the agent opens when.",
   "evidence": {
    "checked": "2026-12-23",
    "how": "Taken from the instructions of this skill.",
    "unknown": "",
    "sources": [
     {
      "part": "F",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Unfoldski",
      "checked": "2026-12-23"
     },
     {
      "part": "S",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Unfoldski",
      "checked": "2026-12-23"
     },
     {
      "part": "G",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Unfoldski",
      "checked": "2026-12-23"
     },
     {
      "part": "P",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Unfoldski",
      "checked": "2026-12-23"
     },
     {
      "part": "Y",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Unfoldski",
      "checked": "2026-12-23"
     },
     {
      "part": "M",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Unfoldski",
      "checked": "2026-12-23"
     }
    ],
    "stale": []
   },
   "legend": [
    [
     "document",
     "A file"
    ],
    [
     "docs",
     "Several files"
    ],
    [
     "frame",
     "A folder"
    ],
    [
     "output",
     "Something that comes out"
    ],
    [
     "arrow",
     "What it is used for"
    ]
   ],
   "current": "flowchart TD\n subgraph F [The skill folder]\n  S@{ shape: doc, label: \"SKILL.md: what the agent does\" }\n  G@{ shape: doc, label: \"GUIDE.md: symbols and ideas\" }\n  P@{ shape: docs, label: \"The finished studio page and two drawings\" }\n end\n S -->|Opened to draw| G\n S -->|Needed the first time| P\n P -->|Copied| Y[\\Your own studio\\]\n S -->|Read every time, if you have it| M@{ shape: doc, label: \"my-rules.md: your own rules\" }",
   "steps": []
  },
  {
   "name": "Agent gets the studio ready",
   "about": "What happens the first time, and later.",
   "evidence": {
    "checked": "2026-12-23",
    "how": "Taken from the instructions of this skill.",
    "unknown": "",
    "sources": [
     {
      "part": "A",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     },
     {
      "part": "E",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     },
     {
      "part": "UP",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     },
     {
      "part": "R",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     },
     {
      "part": "UQ",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     },
     {
      "part": "UD",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     },
     {
      "part": "K",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     },
     {
      "part": "N",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     },
     {
      "part": "O",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     },
     {
      "part": "Z",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Setup",
      "checked": "2026-12-23"
     }
    ],
    "stale": []
   },
   "legend": [
    [
     "start or end",
     "Start or end"
    ],
    [
     "question",
     "A question that decides the path"
    ],
    [
     "step",
     "A step. The label starts with who does it"
    ],
    [
     "arrow",
     "What happens next"
    ]
   ],
   "current": "flowchart TD\n A([Agent needs a studio]) --> E{Is there already a studio?}\n E -->|Yes| UP{Is it up to date?}\n UP -->|Yes| R([The studio is ready])\n UP -->|No| UQ{Do you want the new page?}\n UQ -->|No| R\n UQ -->|Yes| UD[Agent swaps the page and leaves your drawings alone]\n UD --> Z\n E -->|No| K{May the agent copy the studio?}\n K -->|No| N([Agent stops])\n K -->|Yes| O[Agent copies the page from the skill]\n O --> Z[Agent opens it and checks that it works]\n Z --> R",
   "steps": []
  },
  {
   "name": "Agent makes a drawing",
   "about": "How the agent gets from your request to a drawing you can trust.",
   "evidence": {
    "checked": "2026-12-23",
    "how": "Taken from the instructions of this skill.",
    "unknown": "",
    "sources": [
     {
      "part": "A",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "KD",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "TR",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "AS",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "C",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "S",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "Q",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     }
    ],
    "stale": []
   },
   "legend": [
    [
     "start or end",
     "Start or end"
    ],
    [
     "question",
     "A question that decides the path"
    ],
    [
     "step",
     "A step. The label starts with who does it"
    ],
    [
     "own chart",
     "A bigger part with its own chart"
    ],
    [
     "arrow",
     "What happens next"
    ]
   ],
   "current": "flowchart TD\n A([You ask for a drawing]) --> KD{Is it about code?}\n KD -->|Yes| TR[Agent does static code analysis]\n KD -->|No| AS[Agent looks at the real thing and asks people]\n TR --> C\n AS --> C[Agent draws Current and notes where each part comes from]\n C --> S[[Agent draws the change]]\n S --> Q([Agent lists the open questions and shows it to you])",
   "steps": []
  },
  {
   "name": "Agent draws the change",
   "about": "How Current becomes After, one step at a time.",
   "evidence": {
    "checked": "2026-12-23",
    "how": "Taken from the instructions of this skill.",
    "unknown": "",
    "sources": [
     {
      "part": "A",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "EX",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "S",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "L",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "X",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     },
     {
      "part": "D",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Make a drawing",
      "checked": "2026-12-23"
     }
    ],
    "stale": []
   },
   "legend": [
    [
     "start or end",
     "Start or end"
    ],
    [
     "question",
     "A question that decides the path"
    ],
    [
     "step",
     "A step. The label starts with who does it"
    ],
    [
     "frame",
     "A loop. Its title says what repeats and when it stops"
    ],
    [
     "arrow",
     "What happens next"
    ]
   ],
   "current": "flowchart TD\n A([Current is drawn]) --> S\n subgraph EX [Draw and improve until correct and easy to read]\n  S[Agent draws the change in steps] --> L[Agent looks at the chart in the studio]\n  L --> X{Is it explained, correct and easy to read?}\n  X -->|No, improve it| S\n end\n X -->|Yes| D([The drawing is ready for you])",
   "steps": []
  },
  {
   "name": "Agent keeps Current true",
   "about": "How the agent makes sure that Current matches the real thing.",
   "evidence": {
    "checked": "2026-12-23",
    "how": "Taken from the instructions of this skill.",
    "unknown": "",
    "sources": [
     {
      "part": "A",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Keep Current true",
      "checked": "2026-12-23"
     },
     {
      "part": "LC",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Keep Current true",
      "checked": "2026-12-23"
     },
     {
      "part": "T",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Keep Current true",
      "checked": "2026-12-23"
     },
     {
      "part": "X",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Keep Current true",
      "checked": "2026-12-23"
     },
     {
      "part": "G",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Keep Current true",
      "checked": "2026-12-23"
     },
     {
      "part": "D",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Keep Current true",
      "checked": "2026-12-23"
     }
    ],
    "stale": []
   },
   "legend": [
    [
     "start or end",
     "Start or end"
    ],
    [
     "question",
     "A question that decides the path"
    ],
    [
     "step",
     "A step. The label starts with who does it"
    ],
    [
     "frame",
     "A loop. Its title says what repeats and when it stops"
    ],
    [
     "arrow",
     "What happens next"
    ]
   ],
   "current": "flowchart TD\n A([Agent has a drawing]) --> T\n subgraph LC [Check and fix Current until it is true]\n  T{Does Current match the real thing?} -->|No| X[Agent marks what may be out of date]\n  X --> G[Agent fixes Current, or asks you]\n  G -->|Check again| T\n end\n T -->|Yes| D([Agent carries on])",
   "steps": []
  },
  {
   "name": "You give notes",
   "about": "How your notes and your approval reach the agent.",
   "evidence": {
    "checked": "2026-12-23",
    "how": "Taken from the instructions of this skill.",
    "unknown": "",
    "sources": [
     {
      "part": "F",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Work from feedback",
      "checked": "2026-12-23"
     },
     {
      "part": "LF",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Work from feedback",
      "checked": "2026-12-23"
     },
     {
      "part": "G",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Work from feedback",
      "checked": "2026-12-23"
     },
     {
      "part": "A",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Work from feedback",
      "checked": "2026-12-23"
     },
     {
      "part": "B",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Work from feedback",
      "checked": "2026-12-23"
     },
     {
      "part": "E",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Work from feedback",
      "checked": "2026-12-23"
     },
     {
      "part": "I",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Work from feedback",
      "checked": "2026-12-23"
     }
    ],
    "stale": []
   },
   "legend": [
    [
     "start or end",
     "Start or end"
    ],
    [
     "question",
     "A question that decides the path"
    ],
    [
     "step",
     "A step. The label starts with who does it"
    ],
    [
     "frame",
     "A loop. Its title says what repeats and when it stops"
    ],
    [
     "arrow",
     "What happens next"
    ]
   ],
   "current": "flowchart TD\n F([You press Refresh and look at it]) --> G\n subgraph LF [Give notes and update until you are happy]\n  G{Are you happy with it?} -->|No| A[You click the parts and leave notes]\n  A --> B[You copy the open notes and paste them in the chat]\n  B --> E[Agent updates the drawing and answers each note]\n  E -->|Refresh and look again| G\n end\n G -->|Yes| I([You copy the Implement prompt and paste it])",
   "steps": []
  },
  {
   "name": "Agent builds and checks",
   "about": "What happens after you paste the Implement prompt, and how you know that you got what you agreed.",
   "evidence": {
    "checked": "2026-12-23",
    "how": "Taken from the instructions of this skill.",
    "unknown": "",
    "sources": [
     {
      "part": "P",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Build and check",
      "checked": "2026-12-23"
     },
     {
      "part": "B",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Build and check",
      "checked": "2026-12-23"
     },
     {
      "part": "LB",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Build and check",
      "checked": "2026-12-23"
     },
     {
      "part": "AU",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Build and check",
      "checked": "2026-12-23"
     },
     {
      "part": "MA",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Build and check",
      "checked": "2026-12-23"
     },
     {
      "part": "FX",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Build and check",
      "checked": "2026-12-23"
     },
     {
      "part": "RC",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Build and check",
      "checked": "2026-12-23"
     },
     {
      "part": "SH",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Build and check",
      "checked": "2026-12-23"
     },
     {
      "part": "DN",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Build and check",
      "checked": "2026-12-23"
     }
    ],
    "stale": []
   },
   "legend": [
    [
     "start or end",
     "Start or end"
    ],
    [
     "question",
     "A question that decides the path"
    ],
    [
     "step",
     "A step. The label starts with who does it"
    ],
    [
     "output",
     "Something that comes out"
    ],
    [
     "frame",
     "A loop. Its title says what repeats and when it stops"
    ],
    [
     "arrow",
     "What happens next"
    ]
   ],
   "current": "flowchart TD\n P([You paste the Implement prompt]) --> B[Agent builds the agreed steps]\n B --> AU\n subgraph LB [Check and fix until it matches what you agreed]\n  AU[Agent checks each step and records the result] --> MA{Does it match what you agreed?}\n  MA -->|No| FX[Agent fixes it, or asks you to accept the difference]\n  FX -->|Check again| AU\n end\n MA -->|Yes, or you accepted it| RC[Agent redraws Current from what is really there]\n RC --> SH[\\Studio shows what you agreed next to what was built\\]\n SH --> DN([You see for each step: built, different or not built])",
   "steps": []
  },
  {
   "name": "You change how the skill works",
   "about": "How to make the skill work your way. An update never removes your rules.",
   "evidence": {
    "checked": "2026-12-23",
    "how": "Taken from the instructions of this skill.",
    "unknown": "",
    "sources": [
     {
      "part": "A",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Change how the skill works",
      "checked": "2026-12-23"
     },
     {
      "part": "LW",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Change how the skill works",
      "checked": "2026-12-23"
     },
     {
      "part": "B",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Change how the skill works",
      "checked": "2026-12-23"
     },
     {
      "part": "C",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Change how the skill works",
      "checked": "2026-12-23"
     },
     {
      "part": "Q",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Change how the skill works",
      "checked": "2026-12-23"
     },
     {
      "part": "I",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Change how the skill works",
      "checked": "2026-12-23"
     },
     {
      "part": "W",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Change how the skill works",
      "checked": "2026-12-23"
     },
     {
      "part": "D",
      "kind": "document",
      "where": "SKILL.md",
      "name": "Change how the skill works",
      "checked": "2026-12-23"
     }
    ],
    "stale": []
   },
   "legend": [
    [
     "start or end",
     "Start or end"
    ],
    [
     "question",
     "A question that decides the path"
    ],
    [
     "step",
     "A step. The label starts with who does it"
    ],
    [
     "frame",
     "A loop. Its title says what repeats and when it stops"
    ],
    [
     "arrow",
     "What happens next"
    ]
   ],
   "current": "flowchart TD\n A([You want the skill to work differently]) --> B\n subgraph LW [Give notes and redraw until it is what you want]\n  B[You leave a note on one of these charts] --> C[Agent draws your change next to how it works now]\n  C --> Q{Is it what you want?}\n  Q -->|No, another note| B\n end\n Q -->|Yes| I[You copy the Implement prompt and paste it]\n I --> W[Agent writes your rule in my-rules.md]\n W --> D([Agent follows it from now on])",
   "steps": []
  }
 ],
 "feedback": [],
 "built": null
})
