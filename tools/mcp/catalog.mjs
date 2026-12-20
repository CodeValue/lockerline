// What each role offers. The descriptions are as long as the ones real servers ship.
const boilerplate = (system) =>
  `Results are paginated. Pass the cursor from the previous answer to get the next page, and stop when no cursor comes back. ` +
  `Dates are ISO 8601 with an offset; dates without one are read as UTC. ${system} applies the permissions of the signed-in user, so an empty result can mean "nothing found" or "not allowed to see it". ` +
  `Use the narrowest filter you can: broad queries are slow and may be cut off. Do not call this tool in a loop to poll for changes; use the matching watch tool instead. ` +
  `Fields that have no value are left out of the answer rather than returned as null. Identifiers are case sensitive. Rate limits apply per user, not per session.`;

const common = {
  cursor: {
    type: "string",
    description: "Opaque pagination cursor from the previous answer. Leave out for the first page.",
  },
  limit: {
    type: "integer",
    minimum: 1,
    maximum: 200,
    description:
      "Page size between 1 and 200. The default of 50 suits most uses; raise it only for exports.",
  },
  fields: {
    type: "array",
    items: { type: "string" },
    description:
      "Return only these fields. Leave out to get the default set, which is usually more than you need.",
  },
  since: {
    type: "string",
    format: "date-time",
    description: "Only items changed at or after this moment. ISO 8601 with offset.",
  },
  include_archived: {
    type: "boolean",
    description:
      "Also return archived items. Off by default because archived items are rarely what the user wants.",
  },
};

const tool = (system, name, purpose, extra = {}, answer) => ({
  name,
  description: `${purpose} ${boilerplate(system)}`,
  inputSchema: { type: "object", properties: { ...extra, ...common } },
  answer: answer ?? (() => ({ items: [], note: "Nothing found." })),
});

const crud = (system, nouns) =>
  nouns.flatMap((noun) => [
    tool(system, `list_${noun}s`, `Lists ${noun}s in ${system}, newest first.`, {
      query: { type: "string", description: `Free-text filter over the ${noun} title and body.` },
    }),
    tool(system, `get_${noun}`, `Fetches one ${noun} from ${system} with its full history.`, {
      id: { type: "string", description: `The ${noun} id.` },
    }),
    tool(
      system,
      `update_${noun}`,
      `Changes one ${noun} in ${system}. Only the fields you pass are changed.`,
      {
        id: { type: "string", description: `The ${noun} id.` },
        patch: { type: "object", description: "Fields to change, by name." },
      },
    ),
  ]);

const rules = {
  "return-fee": {
    amountAgorot: 675,
    per: "returned parcel",
    validFrom: "2026-10-01",
    approvedBy: "Dana, finance",
  },
  "handling-fee": {
    amountAgorot: 150,
    per: "stored parcel",
    validFrom: "2026-09-01",
    approvedBy: "Dana, finance",
  },
  "storage-fee": {
    amountAgorot: 200,
    per: "started day after 2 free days",
    validFrom: "2026-09-01",
    approvedBy: "Dana, finance",
  },
};

export const catalog = {
  tracker: {
    instructions: "Work items and sprints.",
    tools: crud("Tracker", ["ticket", "sprint", "comment", "label", "worklog"]),
  },
  wiki: {
    instructions: "Team wiki pages.",
    tools: crud("Wiki", ["page", "space", "attachment", "template"]),
  },
  metrics: {
    instructions: "Dashboards and alerts.",
    tools: crud("Metrics", ["dashboard", "alert", "series", "incident"]),
  },
  flags: {
    instructions: "Feature flags.",
    tools: crud("Flags", ["flag", "segment", "environment", "experiment"]),
  },
  "billing-rules": {
    instructions:
      "The current price of everything Lockerline charges for. The only source finance keeps up to date.",
    tools: [
      tool(
        "Billing rules",
        "list_billing_rules",
        "Lists the billing rules that are valid today: return fee, handling fee, storage fee.",
        {},
        () => ({ rules: Object.keys(rules) }),
      ),
      tool(
        "Billing rules",
        "get_billing_rule",
        "Returns one billing rule with its amount in agorot, the unit it is charged per, and who approved it.",
        { rule: { type: "string", enum: Object.keys(rules), description: "Rule name." } },
        ({ rule }) => rules[rule] ?? { error: `No rule ${rule}`, rules: Object.keys(rules) },
      ),
      ...crud("Billing rules", ["invoice", "contract", "discount"]),
    ],
  },
};
