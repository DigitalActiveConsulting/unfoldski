# Drawing guide

The studio's ? button shows the user the same guide, without the examples at the end. You use the same guide when you draw.

## Flowchart notation: fixed

Flowcharts use standardized symbols. Always draw each of these things with its own symbol, in every flowchart. A plain rectangle is only for a step. Never use it for an input, an output, a document, a database, a question, a start or an end.

| Meaning | Technical name | Looks like | Mermaid |
|---|---|---|---|
| Start or end | Terminator | Pill | `A([Order received])` |
| A step that someone or something does | Process | Rectangle | `B[invoice.py adds up the total]` |
| A question that decides the path. Label every exit | Decision | Diamond | `C{Is it paid?}` |
| Anything that comes into the process from outside | Input | Parallelogram leaning right | `D[/Order number/]` |
| Anything the process gives to someone or something outside | Output | Parallelogram leaning left | `E[\Total price\]` |
| A paper or file that is made and used inside the process | Document | Wavy bottom | `F@{ shape: doc, label: "Work ticket" }` |
| A database | Database | Cylinder | `G[(Orders database)]` |
| A part explained in its own chart | Predefined process | Double side walls | `H[[Check the address]]` |
| Physical work done by hand. Typing, calling and sending are ordinary steps | Manual operation | Wide-top trapezoid | `I[\Clerk signs the form/]` |
| Setting something up before the work | Preparation | Hexagon | `J{{Load the settings}}` |
| Waiting for someone or something | Delay | Rounded on the right side | `M@{ shape: delay, label: "Wait for parts" }` |

To continue somewhere else on the page, use a connector: two circles with the same letter, `K((A))` and `L((A))`.

**Input and output come first.** If something enters or leaves the process, it is a parallelogram, even when it is a file, a form, a message or a receipt. So an orders file that arrives from outside is an input, and an invoice sent to a customer is an output. Look at it from the side of whoever runs the process. A file that the process itself reads, writes and keeps, such as a JSON file used as storage, is a database. A database is always a cylinder.

Put labels with punctuation in quotes: `B["Save (draft)"]`, `D[/"Orders (today)"/]`, `E[\"Page (new)"\]`. Use another symbol only when none of these fits, and explain it in the legend. Name who or what does each step: the person, team, script or service.

**Sending something:** draw the step that sends it, then the output. Leave the step out if the output says enough. **Physical things and money** that come in or go out are inputs and outputs too. **A file that nobody outside uses**, such as a log, is a document.

## Easy to read

- Map the whole subject first. For example, an order map can show ordering, delivery and returns. Open Delivery to see address checks, dispatch and tracking. Use double side walls for each linked box and match its label to the detail chart name. Give each detail chart one story.
- Give it a clear start and end. Run the main path in one direction.
- Draw a loop as a frame, with a `subgraph` around the work and its question. The title says what repeats and when it stops, such as "Check and fix the order until it is complete". Never write only "Repeat until ...". Show one arrow back and one way out. Use more ways out when the outcomes really differ, and label each.
- Feed extra inputs in from the side, where they are used. Use dashed arrows for data that moves without being the next step, and say so in the legend.
- When several people or scripts take part and the handovers matter, give each its own lane.
- Use colour only when it says something, and say the same in words.
- Redraw it if lines cross without need, labels touch, or the text is small. If the studio says "Small text", first give a part its own chart, then try the other direction, `TD` or `LR`. After two tries it is fine if the chart reads well with Make bigger, where the user can drag to see the rest.

## Other symbols

Use these only when a fixed symbol can't say it. Write them as `N@{ shape: NAME, label: "Text" }` and explain them in the legend. The meanings are ours, not part of a standard.

| Looks like | Use it for | Name |
|---|---|---|
| Rounded rectangle | Identify an event that happens during a process. | `rounded` |
| Small circle | Mark an entry point in a compact chart. Prefer a pill when a label is needed. | `sm-circ` |
| Double circle | Mark completion in a compact chart that starts with a small circle. | `dbl-circ` |
| Framed circle | Mark a forced stop in compact notation. Label the reason nearby. | `fr-circ` |
| Fork or join bar | Split work into parallel paths or wait for all incoming paths to finish. Label the branches. | `fork` |
| Filled circle | Join alternative paths without waiting for every path. Use a bar when all must finish. | `f-circ` |
| Notched pentagon | Set the limit on repetitions. Name the bound and show the exit. | `notch-pent` |
| Burst | Flag a disruption or exceptional event. Explain the recovery path. | `bang` |
| Asymmetric block | Point to a different page or diagram. Include the precise destination in the label. | `odd` |
| Divided rectangle | Show one process with distinct internal phases that stay together. | `div-rect` |
| Lined rectangle | Mark a required procedure governed by a named rule. Link the rule in the notes. | `lin-rect` |
| Stacked rectangles | Show repeated instances of the same process as a batch. | `st-rect` |
| Tagged rectangle | Identify work tracked under a specific tag or reference. | `tag-rect` |
| Wide-bottom trapezoid | Give an action priority over routine work. State the reason. | `trap-b` |
| Hourglass | Collate items into related sets. Use the delay shape for waiting. | `hourglass` |
| Upright triangle | Extract a selected part of a larger set. | `tri` |
| Crossed circle | Summarize multiple values into one result. | `cross-circ` |
| Person | Identify the human role involved. Put their work in a separate step. | `person` |
| Sloped rectangle | A person enters data by hand. | `sl-rect` |
| Display | Show information presented on a screen. | `curv-trap` |
| Browser window | Identify an interaction surface in a web browser. | `browser` |
| Console | Identify a command-line interface. | `console` |
| Cloud | Represent an external service or network whose internals are outside this view. | `cloud` |
| Lightning bolt | Identify a communication link. Name the channel on an adjoining arrow. | `bolt` |
| Stacked documents | Represent several documents handled together. | `docs` |
| Lined document | Identify a structured document with defined fields. | `lin-doc` |
| Tagged document | Identify a document by a tracking label or version. | `tag-doc` |
| Notched card | Represent a single record handled as a card. | `notch-rect` |
| Folder | Group files in a directory. | `folder` |
| Inverted triangle | Represent a manual filing system, such as a paper archive. | `flip-tri` |
| Paper tape | Show a sequential paper tape medium in a legacy system. | `flag` |
| Data store | Identify a store when its technology is unspecified. Use a cylinder for a known database. | `datastore` |
| Bucket | Identify a named collection in object storage. | `bucket` |
| Stored data | Represent retained information itself, distinct from its container. | `bow-rect` |
| Window pane | Represent internal working storage, such as memory used during a run. | `win-pane` |
| Horizontal cylinder | Show direct-access storage when random retrieval matters. | `h-cyl` |
| Lined cylinder | Identify disk storage when the physical medium matters. | `lin-cyl` |
| Plain text | Provide a heading or explanation outside the process path. | `text` |
| Left brace | Add a note to the right of the item it explains. | `brace` |
| Right brace | Add a note to the left of the item it explains. | `brace-r` |
| Paired braces | Place a shared note between related items. | `braces` |

## Ideas for what to draw

These are free to choose, never required. Pick what answers the question, mix them, borrow from another group or use something else.

### Developers

| Idea | Question it answers | Fits when | Example | Draw it with |
|---|---|---|---|---|
| Sequence diagram | Who sends what to whom, and in what order? | Several parts talk to each other | What happens between the shop, the bank and the customer when a payment fails | `sequenceDiagram` |
| State machine diagram | What stages can one thing be in, and what moves it on? | Something changes status | An order from placed to paid, sent or cancelled | `stateDiagram-v2` |
| Call graph | Which function calls which? | Before changing a function | Everything that breaks if `send_invoice` changes | `flowchart`, one box per function |
| Dependency graph | What needs what to work? | Before removing or updating a part | Which services stop when the database is down | `flowchart` |
| Data flow diagram | Where does the data come from, and where does it end up? | Data is wrong, lost or private | Where a customer's phone number is stored and sent | `flowchart` with inputs, outputs and databases |
| Entity relationship diagram | What records do we keep, and how do they belong together? | Planning or changing a database | Customers, orders and invoices | `erDiagram` |
| C4 model | What is the system, at the level this reader needs? | Explaining a system to different people | The shop, its users and the outside services it uses | `C4Context`, `C4Container` or `flowchart` |

### Product people and designers

| Idea | Question it answers | Fits when | Example | Draw it with |
|---|---|---|---|---|
| Customer journey map | What does someone go through, and how does it feel? | You know the steps but not the experience | A first purchase, from the advert to unpacking | `journey` |
| User flow | Which steps does someone take to finish one task? | Designing or fixing one task | Resetting a password | `flowchart` |
| User story map | What do people do, and what do we build first? | Planning a first version | Find, book and cancel a room, sorted by release | `flowchart` in columns |
| Service blueprint | What happens behind the scenes at each step the customer sees? | The experience depends on staff or systems | A hotel check-in, with the guest above and the staff below | `flowchart` with lanes |
| Wireflow | Which screen leads to which? | Screens and steps belong together | The four screens of a sign-up | `flowchart`, one box per screen |
| Opportunity solution tree | Which customer problems lead to our goal, and what could solve them? | Choosing what to try | Fewer cancelled orders, its causes and three experiments | `flowchart` as a tree |

### Operations people and consultants

| Idea | Question it answers | Fits when | Example | Draw it with |
|---|---|---|---|---|
| Swimlane diagram | Who does what, and where is work handed over? | Several people, teams or scripts take part | A refund that passes from support to finance | `flowchart`, one `subgraph` per person |
| SIPOC | Who supplies what, what happens, and who gets the result? | A first overview of a process | Supplier, input, process, output and customer of an invoice | `flowchart LR` in five columns |
| Value stream map | Where does time go between the request and the result? | Something takes too long | A repair with one hour of work and three days of waiting | `flowchart LR` with times |
| BPMN | How exactly does the process run, with events and exceptions? | Others use this standard | An approval with a time limit | `flowchart` in the same spirit, Mermaid has no BPMN |
| RACI matrix | Who does it, who answers for it, who is asked and who is told? | Nobody is sure who owns what | Who decides on a price change | `flowchart`, people on one side, decisions on the other, each arrow labelled with the role |
| Fishbone diagram | What could be causing this problem? | Looking for causes together | Why parcels arrive late | `flowchart LR` or `mindmap` |
| IDEF0 | What does each function need, produce, follow and use? | Inputs, outputs, rules and means all matter | Making an invoice: its data, tax rules and script | `flowchart`, with the four kinds of arrows labelled |

### Founders and team leads

| Idea | Question it answers | Fits when | Example | Draw it with |
|---|---|---|---|---|
| Decision tree | Which choice leads where? | A choice with a few clear outcomes | Hire, outsource or wait | `flowchart` |
| Impact map | Who can help reach the goal, and what would they do differently? | Checking that work serves a goal | More repeat orders, through customers and support staff | `flowchart LR` or `mindmap` |
| Roadmap | What comes when? | Agreeing on order and timing | The next three releases | `gantt` or `timeline` |
| Dependency map | What waits for what? | Several teams or projects depend on each other | Which work the launch is waiting for | `flowchart` |
| Wardley map | What should we build, buy or leave to others? | Deciding where to spend effort | Which parts of the shop are special and which are standard | `quadrantChart`, with the two scales as its axes |
| Prioritisation matrix | What gives the most for the least effort? | Too many ideas | Ten ideas by value and effort | `quadrantChart` |

## Examples

Finished drawings that come with the skill. Open one only when it helps.

| Drawing | Shows |
|---|---|
| [Cake orders](../assets/library/example/drawing.js) | A made-up change in two steps: a flowchart with a loop, an input and an output, and a sequence diagram |
| [How this skill works](../assets/library/how-this-skill-works/drawing.js) | Charts that only explain, without a change: a folder, a main path with bigger parts, and loops |
