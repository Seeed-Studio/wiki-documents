# Wiki AI widget: changes for the high-capacity gateway

The gateway behind `https://omega-agent.seeed.cc` (v0.5.0, live since 5 Dec 2026) now runs many bot workers, a
waiting line for chats when every worker is busy, and a staged country rollout. **The current widget keeps
working unchanged.** The changes below let it show visitors what is happening instead of hiding the button or
failing with "busy". Every new field and event is additive; ignore what you do not use yet.

## 1. Availability

`GET /api/wiki-ai/availability` (with the page's `Origin`) now returns one of three states:

| `state` | Body | Show |
| --- | --- | --- |
| `open` | `{"enabled": true, "state": "open", "waitSeconds": 0, "supportEmailNotice": false}` | The chat button. If `waitSeconds` > 0, chats wait in line briefly; you may say "Replies may take a little longer right now". |
| `busy` | `{"enabled": false, "state": "busy", "waitSeconds": 120, "retryAfterSeconds": 120}` | A "High demand, please try again in a few minutes" state (button disabled or a notice). Do not start a session. |
| `closed` | `{"enabled": false, "state": "closed"}` | Nothing, as today (the visitor's country is not open yet, or the service is closed). |

`enabled` stays exactly as before, so the current widget already hides the button for both `busy` and `closed`.

The response carries `Cache-Control: private, max-age=15`: the browser may reuse it for 15 seconds. The CDN does
not cache it because it depends on the visitor's country.

## 2. Polling

Availability was being requested much more often than a visitor needs. Please:

1. Request it once when the page loads.
2. Request it again when the visitor opens the chat panel, if the last answer is older than 60 seconds.
3. Otherwise refresh at most every 5 minutes, with random jitter (for example 4–6 minutes), and only while
   `document.visibilityState === 'visible'`.
4. After `busy`, wait `retryAfterSeconds` (or the `Retry-After` header) before asking again.
5. Do not poll while a chat is streaming.

```js
let next = 0;
async function checkAvailability(force = false) {
  if (!force && Date.now() < next) return lastAvailability;
  const response = await fetch('https://omega-agent.seeed.cc/api/wiki-ai/availability', {credentials: 'omit'});
  lastAvailability = await response.json();
  const retry = lastAvailability.retryAfterSeconds || 0;
  next = Date.now() + Math.max(retry * 1000, (240 + Math.random() * 120) * 1000);
  return lastAvailability;
}
```

## 3. Sessions

`POST /api/wiki-ai/agent/sessions` returns **429** `{"error": {"code": "busy", ...}}` with `Retry-After` while
availability is `busy`. Show the same "High demand" state and keep the visitor's typed question so they can try
again.

The per-conversation turn limit is no longer fixed at 5 on the server. Read it from `quota.limit` in the session
response and in the `quota` event instead of hard-coding it.

## 4. Chat: the waiting line

Send one extra request header to receive place-in-line updates (CORS allows it):

```
X-Wiki-AI-Features: queue
```

When every worker is busy, the chat response opens immediately and waits in line. The stream then contains, in
order:

1. A waiting notice in the activity format the widget already renders (sent with or without the header):
   `{"type":"activity","step":"understand","label":"Waiting for a free assistant","description":"You are number 3 in line. It should take about 40 seconds.","elapsedMs":12}`
2. With the header: `{"type":"queue","position":3,"waitSeconds":40}`, then an update every ~3 seconds as the
   position changes.
3. With the header: `{"type":"queue","position":0,"waitSeconds":0}` when the answer starts.
4. The usual events: `activity` (`understand`, `docs`, `verify`, `write`), `answer_delta`, `answer_reset`,
   `quota`, and finally `result` or `error`.

Rendering suggestions:

- While `position` > 0, show "You're number N in line, about M seconds" with a spinner, and a "Cancel" button.
  Closing the request (`AbortController.abort()`) removes the visitor from the line.
- On `position: 0`, switch to the normal progress steps. A second `understand` activity ("Understanding your
  question") may follow the waiting notice; replace the step's label rather than adding a new row.
- If the line is full or the wait runs out, the gateway answers **429** `{"error": {"code": "busy"}}` with
  `Retry-After` before the stream opens, or ends an open stream with
  `{"type":"error","message":"The assistant is busy with another reply, or the service is at capacity. ..."}`.
  Show "High demand, try again in a moment" and keep the question for a retry.

```js
const response = await fetch(`${base}/api/wiki-ai/agent/chat`, {
  method: 'POST',
  signal: controller.signal,
  headers: {'Content-Type': 'application/json', 'X-Wiki-AI-Visitor': visitorToken, 'X-Wiki-AI-Features': 'queue'},
  body: JSON.stringify({conversationId, turnId, message}),
});
if (response.status === 429) return showBusy(Number(response.headers.get('Retry-After')) || 30);
const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
let buffer = '';
for (;;) {
  const {value, done} = await reader.read();
  if (done) break;
  buffer += value;
  let newline;
  while ((newline = buffer.indexOf('\n')) !== -1) {
    const line = buffer.slice(0, newline).trim();
    buffer = buffer.slice(newline + 1);
    if (!line) continue;
    const event = JSON.parse(line);
    if (event.type === 'queue') event.position > 0 ? showPlace(event.position, event.waitSeconds) : hidePlace();
    else handleEvent(event); // activity, answer_delta, answer_reset, quota, result, error as today
  }
}
```

## 5. Retrying a dropped answer

If the stream ends without a `result` or `error` event (network change, laptop sleep, a server restart), send
the **same** `conversationId`, `turnId` and `message` again. If the first attempt had already finished, its saved
answer is replayed without a second model call; if the visitor's connection dropped before that, the server
stopped the turn and runs it again. Either way it counts once against the quota. Use a new `turnId` only for a
new question.

## 6. Test checklist

- [ ] Availability `open`, `busy` and `closed` each render as described; `busy` shows a retry time.
- [ ] Availability is requested on load, on opening the panel, and at most every ~5 minutes while visible.
- [ ] The chat request sends `X-Wiki-AI-Features: queue`; place-in-line text updates and disappears at
      `position: 0`; Cancel aborts the request.
- [ ] 429 `busy` on sessions or chat keeps the typed question and offers a retry after `Retry-After`.
- [ ] The turn limit comes from `quota.limit`.
- [ ] A stream cut off mid-answer is retried with the same `turnId` and shows the full answer once.

Questions about the gateway: see `gateway.cjs` and `gatewayScheduler.cjs` in this folder. Operator metrics are
`GET /metrics` on the gateway's bound address. That route answers only a direct connection to the bound
address; a request that arrives with the public host name is rejected.
