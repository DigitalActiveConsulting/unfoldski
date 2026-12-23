window.GUIDE = {
 "how": [
  "Ask your agent to draw something. It looks at the real thing first and draws how it works now, called Current.",
  "Each step makes one change. The left side shows the diagram before the step, the right side the diagram after it. After the last step you see After, how it should work.",
  "Click any part of a diagram, or press Comment, to write a note. A blue arrow on a box opens the chart of that part. Press Up, or the path at the top, to go back. Press Drawings to see every chart.",
  "Press Review, then Copy for agent, and paste the text into the chat. Press Refresh when your agent is done. Answered notes move to Done.",
  "When you are happy, press Implement, copy the prompt and paste it into the chat. That is your approval to build it.",
  "After the build, What was built compares what you agreed with what is really there.",
  "Want the skill itself to work differently? Open the drawing How this skill works and leave a note there."
 ],
 "keys": [
  [
   "← and →",
   "Go through the steps"
  ],
  [
   "1",
   "Show all three columns"
  ],
  [
   "2",
   "Make the left diagram bigger"
  ],
  [
   "3",
   "Make the right diagram bigger"
  ],
  [
   "U",
   "Go up to the chart you came from"
  ],
  [
   "Esc",
   "Close a dialog, or show all three columns again"
  ],
  [
   "Shift + arrows",
   "Move the diagram, when it has the focus"
  ],
  [
   "Drag and scroll",
   "Move and zoom the diagram"
  ]
 ],
 "symbolIntro": [
  " Flowcharts use standardized symbols. Always draw each of these things with its own symbol, in every flowchart. A plain rectangle is only for a step. Never use it for an input, an output, a document, a database, a question, a start or an end."
 ],
 "symbolRules": [
  "To continue somewhere else on the page, use a connector: two circles with the same letter, K((A)) and L((A)).",
  "Input and output come first. If something enters or leaves the process, it is a parallelogram, even when it is a file, a form, a message or a receipt. So an orders file that arrives from outside is an input, and an invoice sent to a customer is an output. Look at it from the side of whoever runs the process. A file that the process itself reads, writes and keeps, such as a JSON file used as storage, is a database. A database is always a cylinder.",
  "Put labels with punctuation in quotes: B[\"Save (draft)\"], D[/\"Orders (today)\"/], E[\\\"Page (new)\"\\]. Use another symbol only when none of these fits, and explain it in the legend. Name who or what does each step: the person, team, script or service.",
  "Sending something: draw the step that sends it, then the output. Leave the step out if the output says enough. Physical things and money that come in or go out are inputs and outputs too. A file that nobody outside uses, such as a log, is a document."
 ],
 "symbols": [
  {
   "meaning": "Start or end",
   "name": "Terminator",
   "looks": "Pill",
   "code": "A([Order received])"
  },
  {
   "meaning": "A step that someone or something does",
   "name": "Process",
   "looks": "Rectangle",
   "code": "B[invoice.py adds up the total]"
  },
  {
   "meaning": "A question that decides the path. Label every exit",
   "name": "Decision",
   "looks": "Diamond",
   "code": "C{Is it paid?}"
  },
  {
   "meaning": "Anything that comes into the process from outside",
   "name": "Input",
   "looks": "Parallelogram leaning right",
   "code": "D[/Order number/]"
  },
  {
   "meaning": "Anything the process gives to someone or something outside",
   "name": "Output",
   "looks": "Parallelogram leaning left",
   "code": "E[\\Total price\\]"
  },
  {
   "meaning": "A paper or file that is made and used inside the process",
   "name": "Document",
   "looks": "Wavy bottom",
   "code": "F@{ shape: doc, label: \"Work ticket\" }"
  },
  {
   "meaning": "A database",
   "name": "Database",
   "looks": "Cylinder",
   "code": "G[(Orders database)]"
  },
  {
   "meaning": "A part explained in its own chart",
   "name": "Predefined process",
   "looks": "Double side walls",
   "code": "H[[Check the address]]"
  },
  {
   "meaning": "Physical work done by hand. Typing, calling and sending are ordinary steps",
   "name": "Manual operation",
   "looks": "Wide-top trapezoid",
   "code": "I[\\Clerk signs the form/]"
  },
  {
   "meaning": "Setting something up before the work",
   "name": "Preparation",
   "looks": "Hexagon",
   "code": "J{{Load the settings}}"
  },
  {
   "meaning": "Waiting for someone or something",
   "name": "Delay",
   "looks": "Rounded on the right side",
   "code": "M@{ shape: delay, label: \"Wait for parts\" }"
  },
  {
   "meaning": "Continue somewhere else on the page: two circles with the same letter",
   "name": "Connector",
   "looks": "Circle",
   "code": "K((A))"
  }
 ],
 "readable": [
  "One chart tells one story. Give a bigger part its own chart, and show it as a box with double side walls. Give the box and the chart the same name, so the user can open one from the other.",
  "Give it a clear start and end. Run the main path in one direction.",
  "Draw a loop as a frame, with a subgraph around the work and its question. The title says what repeats and when it stops, such as \"Check and fix the order until it is complete\". Never write only \"Repeat until ...\". Show one arrow back and one way out. Use more ways out when the outcomes really differ, and label each.",
  "Feed extra inputs in from the side, where they are used. Use dashed arrows for data that moves without being the next step, and say so in the legend.",
  "When several people or scripts take part and the handovers matter, give each its own lane.",
  "Use colour only when it says something, and say the same in words.",
  "Redraw it if lines cross without need, labels touch, or the text is small. If the studio says \"Small text\", first give a part its own chart, then try the other direction, TD or LR. After two tries it is fine if the chart reads well with Make bigger, where the user can drag to see the rest."
 ],
 "otherIntro": [
  " Use these only when a fixed symbol can't say it. Write them as N@{ shape: NAME, label: \"Text\" } and explain them in the legend. The meanings are ours, not part of a standard."
 ],
 "other": [
  {
   "looks": "",
   "name": "Rounded rectangle",
   "use": "Identify an event that happens during a process.",
   "code": "N@{ shape: rounded, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Small circle",
   "use": "Mark an entry point in a compact chart. Prefer a pill when a label is needed.",
   "code": "N@{ shape: sm-circ, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Double circle",
   "use": "Mark completion in a compact chart that starts with a small circle.",
   "code": "N@{ shape: dbl-circ, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Framed circle",
   "use": "Mark a forced stop in compact notation. Label the reason nearby.",
   "code": "N@{ shape: fr-circ, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Fork or join bar",
   "use": "Split work into parallel paths or wait for all incoming paths to finish. Label the branches.",
   "code": "N@{ shape: fork, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Filled circle",
   "use": "Join alternative paths without waiting for every path. Use a bar when all must finish.",
   "code": "N@{ shape: f-circ, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Notched pentagon",
   "use": "Set the limit on repetitions. Name the bound and show the exit.",
   "code": "N@{ shape: notch-pent, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Burst",
   "use": "Flag a disruption or exceptional event. Explain the recovery path.",
   "code": "N@{ shape: bang, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Asymmetric block",
   "use": "Point to a different page or diagram. Include the precise destination in the label.",
   "code": "N@{ shape: odd, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Divided rectangle",
   "use": "Show one process with distinct internal phases that stay together.",
   "code": "N@{ shape: div-rect, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Lined rectangle",
   "use": "Mark a required procedure governed by a named rule. Link the rule in the notes.",
   "code": "N@{ shape: lin-rect, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Stacked rectangles",
   "use": "Show repeated instances of the same process as a batch.",
   "code": "N@{ shape: st-rect, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Tagged rectangle",
   "use": "Identify work tracked under a specific tag or reference.",
   "code": "N@{ shape: tag-rect, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Wide-bottom trapezoid",
   "use": "Give an action priority over routine work. State the reason.",
   "code": "N@{ shape: trap-b, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Hourglass",
   "use": "Collate items into related sets. Use the delay shape for waiting.",
   "code": "N@{ shape: hourglass, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Upright triangle",
   "use": "Extract a selected part of a larger set.",
   "code": "N@{ shape: tri, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Crossed circle",
   "use": "Summarize multiple values into one result.",
   "code": "N@{ shape: cross-circ, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Person",
   "use": "Identify the human role involved. Put their work in a separate step.",
   "code": "N@{ shape: person, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Sloped rectangle",
   "use": "A person enters data by hand.",
   "code": "N@{ shape: sl-rect, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Display",
   "use": "Show information presented on a screen.",
   "code": "N@{ shape: curv-trap, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Browser window",
   "use": "Identify an interaction surface in a web browser.",
   "code": "N@{ shape: browser, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Console",
   "use": "Identify a command-line interface.",
   "code": "N@{ shape: console, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Cloud",
   "use": "Represent an external service or network whose internals are outside this view.",
   "code": "N@{ shape: cloud, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Lightning bolt",
   "use": "Identify a communication link. Name the channel on an adjoining arrow.",
   "code": "N@{ shape: bolt, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Stacked documents",
   "use": "Represent several documents handled together.",
   "code": "N@{ shape: docs, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Lined document",
   "use": "Identify a structured document with defined fields.",
   "code": "N@{ shape: lin-doc, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Tagged document",
   "use": "Identify a document by a tracking label or version.",
   "code": "N@{ shape: tag-doc, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Notched card",
   "use": "Represent a single record handled as a card.",
   "code": "N@{ shape: notch-rect, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Folder",
   "use": "Group files in a directory.",
   "code": "N@{ shape: folder, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Inverted triangle",
   "use": "Represent a manual filing system, such as a paper archive.",
   "code": "N@{ shape: flip-tri, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Paper tape",
   "use": "Show a sequential paper tape medium in a legacy system.",
   "code": "N@{ shape: flag, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Data store",
   "use": "Identify a store when its technology is unspecified. Use a cylinder for a known database.",
   "code": "N@{ shape: datastore, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Bucket",
   "use": "Identify a named collection in object storage.",
   "code": "N@{ shape: bucket, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Stored data",
   "use": "Represent retained information itself, distinct from its container.",
   "code": "N@{ shape: bow-rect, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Window pane",
   "use": "Represent internal working storage, such as memory used during a run.",
   "code": "N@{ shape: win-pane, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Horizontal cylinder",
   "use": "Show direct-access storage when random retrieval matters.",
   "code": "N@{ shape: h-cyl, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Lined cylinder",
   "use": "Identify disk storage when the physical medium matters.",
   "code": "N@{ shape: lin-cyl, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Plain text",
   "use": "Provide a heading or explanation outside the process path.",
   "code": "N@{ shape: text, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Left brace",
   "use": "Add a note to the right of the item it explains.",
   "code": "N@{ shape: brace, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Right brace",
   "use": "Add a note to the left of the item it explains.",
   "code": "N@{ shape: brace-r, label: \"Text\" }"
  },
  {
   "looks": "",
   "name": "Paired braces",
   "use": "Place a shared note between related items.",
   "code": "N@{ shape: braces, label: \"Text\" }"
  }
 ],
 "ideasIntro": [
  " These are free to choose, never required. Pick what answers the question, mix them, borrow from another group or use something else.",
  "The groups are only a starting point. Anyone can borrow from any group."
 ],
 "ideas": [
  {
   "group": "Developers",
   "items": [
    {
     "name": "Sequence diagram",
     "question": "Who sends what to whom, and in what order?",
     "fits": "Several parts talk to each other",
     "example": "What happens between the shop, the bank and the customer when a payment fails",
     "draw": "sequenceDiagram",
     "request": "Draw this as a sequence diagram: "
    },
    {
     "name": "State machine diagram",
     "question": "What stages can one thing be in, and what moves it on?",
     "fits": "Something changes status",
     "example": "An order from placed to paid, sent or cancelled",
     "draw": "stateDiagram-v2",
     "request": "Draw this as a state machine diagram: "
    },
    {
     "name": "Call graph",
     "question": "Which function calls which?",
     "fits": "Before changing a function",
     "example": "Everything that breaks if send_invoice changes",
     "draw": "flowchart, one box per function",
     "request": "Draw this as a call graph: "
    },
    {
     "name": "Dependency graph",
     "question": "What needs what to work?",
     "fits": "Before removing or updating a part",
     "example": "Which services stop when the database is down",
     "draw": "flowchart",
     "request": "Draw this as a dependency graph: "
    },
    {
     "name": "Data flow diagram",
     "question": "Where does the data come from, and where does it end up?",
     "fits": "Data is wrong, lost or private",
     "example": "Where a customer's phone number is stored and sent",
     "draw": "flowchart with inputs, outputs and databases",
     "request": "Draw this as a data flow diagram: "
    },
    {
     "name": "Entity relationship diagram",
     "question": "What records do we keep, and how do they belong together?",
     "fits": "Planning or changing a database",
     "example": "Customers, orders and invoices",
     "draw": "erDiagram",
     "request": "Draw this as an entity relationship diagram: "
    },
    {
     "name": "C4 model",
     "question": "What is the system, at the level this reader needs?",
     "fits": "Explaining a system to different people",
     "example": "The shop, its users and the outside services it uses",
     "draw": "C4Context, C4Container or flowchart",
     "request": "Draw this as a C4 model: "
    }
   ]
  },
  {
   "group": "Product people and designers",
   "items": [
    {
     "name": "Customer journey map",
     "question": "What does someone go through, and how does it feel?",
     "fits": "You know the steps but not the experience",
     "example": "A first purchase, from the advert to unpacking",
     "draw": "journey",
     "request": "Draw this as a customer journey map: "
    },
    {
     "name": "User flow",
     "question": "Which steps does someone take to finish one task?",
     "fits": "Designing or fixing one task",
     "example": "Resetting a password",
     "draw": "flowchart",
     "request": "Draw this as a user flow: "
    },
    {
     "name": "User story map",
     "question": "What do people do, and what do we build first?",
     "fits": "Planning a first version",
     "example": "Find, book and cancel a room, sorted by release",
     "draw": "flowchart in columns",
     "request": "Draw this as a user story map: "
    },
    {
     "name": "Service blueprint",
     "question": "What happens behind the scenes at each step the customer sees?",
     "fits": "The experience depends on staff or systems",
     "example": "A hotel check-in, with the guest above and the staff below",
     "draw": "flowchart with lanes",
     "request": "Draw this as a service blueprint: "
    },
    {
     "name": "Wireflow",
     "question": "Which screen leads to which?",
     "fits": "Screens and steps belong together",
     "example": "The four screens of a sign-up",
     "draw": "flowchart, one box per screen",
     "request": "Draw this as a wireflow: "
    },
    {
     "name": "Opportunity solution tree",
     "question": "Which customer problems lead to our goal, and what could solve them?",
     "fits": "Choosing what to try",
     "example": "Fewer cancelled orders, its causes and three experiments",
     "draw": "flowchart as a tree",
     "request": "Draw this as an opportunity solution tree: "
    }
   ]
  },
  {
   "group": "Operations people and consultants",
   "items": [
    {
     "name": "Swimlane diagram",
     "question": "Who does what, and where is work handed over?",
     "fits": "Several people, teams or scripts take part",
     "example": "A refund that passes from support to finance",
     "draw": "flowchart, one subgraph per person",
     "request": "Draw this as a swimlane diagram: "
    },
    {
     "name": "SIPOC",
     "question": "Who supplies what, what happens, and who gets the result?",
     "fits": "A first overview of a process",
     "example": "Supplier, input, process, output and customer of an invoice",
     "draw": "flowchart LR in five columns",
     "request": "Draw this as a SIPOC: "
    },
    {
     "name": "Value stream map",
     "question": "Where does time go between the request and the result?",
     "fits": "Something takes too long",
     "example": "A repair with one hour of work and three days of waiting",
     "draw": "flowchart LR with times",
     "request": "Draw this as a value stream map: "
    },
    {
     "name": "BPMN",
     "question": "How exactly does the process run, with events and exceptions?",
     "fits": "Others use this standard",
     "example": "An approval with a time limit",
     "draw": "flowchart in the same spirit, Mermaid has no BPMN",
     "request": "Draw this as a BPMN: "
    },
    {
     "name": "RACI matrix",
     "question": "Who does it, who answers for it, who is asked and who is told?",
     "fits": "Nobody is sure who owns what",
     "example": "Who decides on a price change",
     "draw": "flowchart, people on one side, decisions on the other, each arrow labelled with the role",
     "request": "Draw this as a RACI matrix: "
    },
    {
     "name": "Fishbone diagram",
     "question": "What could be causing this problem?",
     "fits": "Looking for causes together",
     "example": "Why parcels arrive late",
     "draw": "flowchart LR or mindmap",
     "request": "Draw this as a fishbone diagram: "
    },
    {
     "name": "IDEF0",
     "question": "What does each function need, produce, follow and use?",
     "fits": "Inputs, outputs, rules and means all matter",
     "example": "Making an invoice: its data, tax rules and script",
     "draw": "flowchart, with the four kinds of arrows labelled",
     "request": "Draw this as an IDEF0: "
    }
   ]
  },
  {
   "group": "Founders and team leads",
   "items": [
    {
     "name": "Decision tree",
     "question": "Which choice leads where?",
     "fits": "A choice with a few clear outcomes",
     "example": "Hire, outsource or wait",
     "draw": "flowchart",
     "request": "Draw this as a decision tree: "
    },
    {
     "name": "Impact map",
     "question": "Who can help reach the goal, and what would they do differently?",
     "fits": "Checking that work serves a goal",
     "example": "More repeat orders, through customers and support staff",
     "draw": "flowchart LR or mindmap",
     "request": "Draw this as an impact map: "
    },
    {
     "name": "Roadmap",
     "question": "What comes when?",
     "fits": "Agreeing on order and timing",
     "example": "The next three releases",
     "draw": "gantt or timeline",
     "request": "Draw this as a roadmap: "
    },
    {
     "name": "Dependency map",
     "question": "What waits for what?",
     "fits": "Several teams or projects depend on each other",
     "example": "Which work the launch is waiting for",
     "draw": "flowchart",
     "request": "Draw this as a dependency map: "
    },
    {
     "name": "Wardley map",
     "question": "What should we build, buy or leave to others?",
     "fits": "Deciding where to spend effort",
     "example": "Which parts of the shop are special and which are standard",
     "draw": "quadrantChart, with the two scales as its axes",
     "request": "Draw this as a Wardley map: "
    },
    {
     "name": "Prioritisation matrix",
     "question": "What gives the most for the least effort?",
     "fits": "Too many ideas",
     "example": "Ten ideas by value and effort",
     "draw": "quadrantChart",
     "request": "Draw this as a prioritisation matrix: "
    }
   ]
  }
 ],
 "exampleChart": "flowchart TD\n A([Customer orders a chair]) --> B{{Clerk opens the order form}}\n B --> C[Clerk writes the order]\n I[/Customer's wishes/] -.-> C\n C --> D@{ shape: doc, label: \"Work ticket\" }\n D --> E{Is the wood here?}\n E -->|No| F@{ shape: delay, label: \"Wait for the wood\" }\n F --> G\n E -->|Yes| G[\\Carpenter builds the chair/]\n G --> H[[Check the quality]]\n H --> J[\\Finished chair\\]\n J --> K([Order done])\n C -.-> L[(Orders database)]"
};
