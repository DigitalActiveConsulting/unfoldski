addDrawing({
  "id": "example",
  "title": "Cake orders (practice)",
  "version": "1",
  "goal": "Lose fewer orders and stop the \"is it ready?\" calls.",
  "limits": "The baker still checks every order.",
  "decisions": [
    "The bakery keeps its phone number."
  ],
  "questions": [
    {
      "id": "Q1",
      "round": 1,
      "chart": "Order to cake",
      "part": "B",
      "recommendation": "Close same-day orders at noon so the baker has time to finish them.",
      "text": "How long should the web form stay open for orders on the same day?",
      "answer": "",
      "skipped": false
    },
    {
      "id": "Q2",
      "round": 2,
      "chart": "Order to cake",
      "part": "E",
      "text": "If details are missing at the cutoff, should the baker offer next-day pickup?",
      "recommendation": "Offer the next day on the call so the customer can choose.",
      "answer": "",
      "skipped": false
    }
  ],
  "charts": [
    {
      "name": "Order to cake",
      "about": "What happens after someone wants a cake.",
      "evidence": {
        "checked": "2026-12-23",
        "root": "",
        "how": "Nothing was checked. This drawing is made up for practice.",
        "unknown": "Everything. No real bakery was looked at.",
        "sources": [
          {
            "part": "A",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "B",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "C",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "D",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "E",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "F",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "G",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "P",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "H",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "L",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          }
        ],
        "stale": []
      },
      "legend": [
        [
          "own chart",
          "Open the pick-up details"
        ],
        [
          "start or end",
          "Start or end"
        ],
        [
          "input",
          "Comes in"
        ],
        [
          "step",
          "Someone does something"
        ],
        [
          "question",
          "A question that decides the path"
        ],
        [
          "output",
          "Goes to the customer"
        ],
        [
          "frame",
          "Repeats until the title is true"
        ],
        [
          "arrow",
          "What happens next"
        ]
      ],
      "current": "flowchart TD\n A([Customer wants a cake]) --> B[/Order by phone/]\n B --> C[Baker writes the order down]\n C --> D\n subgraph L[\"Check the order until nothing is missing\"]\n  D{Is anything missing?} -->|Yes| E[Baker calls the customer]\n  E --> D\n end\n D -->|No| F[Baker bakes the cake]\n F --> G[\\Cake\\]\n G --> P[[Pick-up]]\n P --> H([Customer has the cake])",
      "steps": [
        {
          "id": "S1",
          "title": "Take orders with a web form",
          "why": "Handwritten orders get lost.",
          "action": [
            "Put an order form on the website.",
            "Let order.py save each order."
          ],
          "changes": [
            {
              "part": "B",
              "why": "The order now comes from the form instead of a call."
            },
            {
              "part": "C",
              "why": "Nobody has to write the order down any more."
            },
            {
              "part": "S",
              "why": "A saved order can be found again."
            }
          ],
          "check": "Send a test order for a lemon cake. It shows up in the saved orders.",
          "diagram": "flowchart TD\n A([Customer wants a cake]) --> B[/Order from the web form/]\n B --> S[order.py saves the order]\n S --> D\n subgraph L[\"Check the order until nothing is missing\"]\n  D{Is anything missing?} -->|Yes| E[Baker calls the customer]\n  E --> D\n end\n D -->|No| F[Baker bakes the cake]\n F --> G[\\Cake\\]\n G --> P[[Pick-up]]\n P --> H([Customer has the cake])"
        },
        {
          "id": "S2",
          "title": "Send a receipt",
          "why": "Customers call to ask if the order arrived.",
          "action": [
            "Send a receipt as soon as nothing is missing."
          ],
          "changes": [
            {
              "part": "R",
              "why": "The customer can see what was ordered."
            },
            {
              "part": "D->F",
              "why": "The receipt now comes before the baking."
            }
          ],
          "check": "Finish the lemon cake order. The receipt arrives and names the lemon cake.",
          "diagram": "flowchart TD\n A([Customer wants a cake]) --> B[/Order from the web form/]\n B --> S[order.py saves the order]\n S --> D\n subgraph L[\"Check the order until nothing is missing\"]\n  D{Is anything missing?} -->|Yes| E[Baker calls the customer]\n  E --> D\n end\n D -->|No| R[\\Receipt\\]\n R --> F[Baker bakes the cake]\n F --> G[\\Cake\\]\n G --> P[[Pick-up]]\n P --> H([Customer has the cake])"
        }
      ]
    },
    {
      "name": "Pick-up",
      "about": "How the customer learns that the cake is ready.",
      "evidence": {
        "checked": "2026-12-23",
        "root": "",
        "how": "Nothing was checked. This drawing is made up for practice.",
        "unknown": "Everything. No real bakery was looked at.",
        "sources": [
          {
            "part": "C",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "B",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "Ask again until the cake is ready",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "Is my cake ready?",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "Not yet",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "Yes, it is ready",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          },
          {
            "part": "Picks up the cake",
            "kind": "made up",
            "where": "Invented for practice",
            "checked": "2026-12-23"
          }
        ],
        "stale": []
      },
      "legend": [
        [
          "step",
          "A person or a script"
        ],
        [
          "arrow",
          "Says or does something"
        ],
        [
          "dashed arrow",
          "An answer or a message"
        ],
        [
          "frame",
          "Repeats until the title is true"
        ]
      ],
      "current": "sequenceDiagram\n participant C as Customer\n participant B as Baker\n loop Ask again until the cake is ready\n  C->>B: Is my cake ready?\n  B-->>C: Not yet\n end\n B-->>C: Yes, it is ready\n C->>B: Picks up the cake",
      "steps": [
        {
          "id": "S3",
          "title": "Tell the customer when the cake is ready",
          "why": "The baker has to stop working to answer the phone.",
          "action": [
            "Let notify.py send a text message when the baker marks the cake as ready."
          ],
          "changes": [
            {
              "part": "M",
              "why": "A script can send the message without the baker."
            },
            {
              "part": "Ask again until the cake is ready",
              "why": "Nobody has to ask any more."
            },
            {
              "part": "Is my cake ready?",
              "why": "The message comes first."
            },
            {
              "part": "Not yet",
              "why": "Without the question there is no such answer."
            },
            {
              "part": "Yes, it is ready",
              "why": "The text message says this."
            },
            {
              "part": "The cake is ready",
              "why": "The script needs to know when to send the message."
            },
            {
              "part": "Text message with the pick-up time",
              "why": "The customer knows when to come."
            }
          ],
          "check": "Mark a test cake as ready. One text message arrives with the right time.",
          "diagram": "sequenceDiagram\n participant C as Customer\n participant B as Baker\n participant M as notify.py\n B->>M: The cake is ready\n M-->>C: Text message with the pick-up time\n C->>B: Picks up the cake"
        }
      ]
    }
  ],
  "feedback": [],
  "built": null
})
