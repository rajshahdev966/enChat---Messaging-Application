<p align="center">
  <img src="client/src/assets/enChat_logo.png" alt="enChat logo - private messaging app" width="170" />
</p>

<h1 align="center">enChat · Just Between Us</h1>

<p align="center">
  <strong>A calm, consent-first chat app where you decide who can find you, see you, and message you.</strong><br />
  Built with React 19, Node.js, Express 5, MongoDB and Socket.IO.
</p>

<p align="center">
  <a href="https://your-live-url.com"><img alt="Live Demo" src="https://img.shields.io/badge/Live_Demo-open_enChat-2E7D32?style=for-the-badge" /></a>
</p>

<p align="center">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" />
  <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" />
  <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" />
  <img alt="Redux Toolkit" src="https://img.shields.io/badge/Redux_Toolkit-state-764ABC?logo=redux&logoColor=white" />
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-ES_Modules-339933?logo=nodedotjs&logoColor=white" />
  <img alt="Express 5" src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white" />
  <img alt="MongoDB" src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white" />
  <img alt="Socket.IO" src="https://img.shields.io/badge/Socket.IO-4-010101?logo=socketdotio&logoColor=white" />
  <img alt="Redis" src="https://img.shields.io/badge/Redis-optional_cache-DC382D?logo=redis&logoColor=white" />
  <img alt="Status" src="https://img.shields.io/badge/status-in_active_development-orange" />
</p>

> **Straight talk about security:** enChat does **not** have end-to-end encryption yet. Messages travel to the server and sit in MongoDB as plain text. Private photo links and contact checks control *who can reach whom*, not *who can read what*. Please don't use it for anything that must stay hidden from the server owner.

---

## 📸 Screenshots

> Replace these with your own captures under `docs/screenshots/`.

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/dashboard.png" alt="enChat chats dashboard" /></td>
    <td width="50%"><img src="docs/screenshots/people-discovery.png" alt="enChat people discovery and search" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Chats dashboard</sub></td>
    <td align="center"><sub>People discovery</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/direct-messaging.png" alt="enChat real-time direct messaging" /></td>
    <td width="50%"><img src="docs/screenshots/profile-privacy.png" alt="enChat profile privacy settings" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Real-time direct chat</sub></td>
    <td align="center"><sub>Profile and privacy controls</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/light-theme.png" alt="enChat light theme - Sanctuary Quietude" /></td>
    <td width="50%"><img src="docs/screenshots/dark-theme.png" alt="enChat dark theme - Sanctuary Nocturne" /></td>
  </tr>
  <tr>
    <td align="center"><sub>Light · Sanctuary Quietude</sub></td>
    <td align="center"><sub>Dark · Sanctuary Nocturne</sub></td>
  </tr>
</table>

---

## 📑 Contents

[Why enChat](#-why-enchat) · [Features](#-what-works-today) · [Architecture](#-how-it-fits-together) · [Core flows](#-core-flows) · [Problems I solved](#-problems-i-ran-into-and-how-i-solved-them) · [Performance](#-keeping-it-light) · [Limitations](#-honest-limitations) · [Roadmap](#-roadmap) · [Technical reference](#-technical-reference) · [Run locally](#-run-it-locally) · [About me](#-about-the-developer)

---

## 💡 Why enChat

Most chat apps are built to keep you scrolling, pinging and discoverable by everyone. I wanted to try the opposite: a messenger that feels slow, quiet and deliberate.

The idea is in the name, **Just Between Us**. Nobody can message you unless you've agreed to connect. Every part of your profile has its own visibility setting. The UI stays out of the way.

| Principle | What it means | Where it shows up |
| --- | --- | --- |
| **Connection by consent** | Chat only after both sides approve | Request, approve, reject, cancel, remove and block flows |
| **Privacy as a setting** | You pick who sees your bio, caption and photo | `everyone` / `contacts` / `me`, checked on the server |
| **Quiet by design** | Less noise, more room | Warm parchment and midnight-green themes, mobile-first, subtle motion |
| **Honest security** | No fake "encrypted" badges | E2EE is clearly marked as not built yet |
| **Built in layers** | UI, state, hooks and API stay separate | Feature folders on the client, route → controller → service → DAO on the server |

---

## ✅ What works today

- **Accounts:** sign up, log in and out, refresh sessions, reset a forgotten password
- **One active session:** logging in somewhere new kicks the old session (and its sockets) out
- **Profiles:** bio, caption, interests, per-field visibility and a private profile photo
- **People search:** find users by name, caption or bio, with recommended or A–Z sorting and cursor pagination
- **Relationships:** send, approve, reject, re-approve, cancel, remove, block and unblock
- **Real-time chat:** one-to-one text messages over Socket.IO, message history, read markers
- **Themes:** light, dark and system mode, remembered in the browser

<details>
<summary><strong>🚧 Not built yet (so nobody gets surprised)</strong></summary>

- End-to-end encryption
- Group chats (the schema allows it, but creation and delivery don't exist)
- Notifications, quiet hours, reactions, media, voice/video calls, disappearing messages
- Multi-device sessions
- Email delivery for password reset (in development the API just returns the code)
- The notifications settings screen is a design preview only

</details>

---

## 🧩 How it fits together

```mermaid
flowchart LR
  subgraph Browser["Browser · React client"]
    R["Router + route guards"] --> U["Feature and shared UI"]
    U <--> S["Redux Toolkit slices"]
    S --> A["API modules · fetch"]
    S --> C["Socket.IO client"]
  end

  subgraph Server["Node.js · Express 5"]
    H["REST routes"] --> V["Validators + middleware"] --> K["Controllers"] --> SV["Services"] --> D["DAOs"]
    SA["Socket auth"] --> SE["Socket events"] --> SV
  end

  A <-->|JSON| H
  C <-->|authenticated events| SA
  D <--> M[("MongoDB")]
  SV -. optional cache .-> RD[("Redis")]
  SV --> IK[("ImageKit · private photos")]
```

HTTP and sockets share one server and call the **same service layer**, so the rules for contacts and conversations live in one place. MongoDB is the source of truth. Redis is only a cache, and the app works fine without it. ImageKit stores photos, while the database keeps just the file path.

### Frontend in four layers

| Layer | Job | Example |
| --- | --- | --- |
| **UI** | Pages and reusable components | `PeoplePage.jsx`, `Button.jsx` |
| **State** | Redux slices, thunks, loading and error state | `peopleSlice.js`, `authSlice.js` |
| **Hooks** | Reusable behaviour like debounced search | `usePeopleSearch.js` |
| **API** | HTTP calls and the socket boundary | `people.api.js`, `socketClient.js` |

---

## 🔄 Core flows

### Login and session lifecycle

```mermaid
flowchart TD
  A["User logs in"] --> B["Password checked against bcrypt hash"]
  B --> C["New session ID generated"]
  C --> D["15-min access token returned"]
  C --> E["7-day refresh token set as HTTP-only cookie"]
  C --> F["Old session and its sockets disconnected"]
  D --> G["Client keeps access token in memory only"]
  G --> H["Silent refresh about every 14 minutes"]
  H --> I["Refresh token rotated, only its hash is stored"]
```

### Contact request states

```mermaid
flowchart LR
  N["No relation"] -->|connect| P["Pending"]
  P -->|approve| AC["Accepted"]
  P -->|reject| RJ["Rejected"]
  P -->|sender cancels| X["Deleted"]
  RJ -->|other person re-approves| AC
  AC -->|remove| RM["Removed"]
  RM -->|connect again| P
  AC -->|block| BL["Blocked, no messaging"]
```

### Sending a message

```mermaid
sequenceDiagram
  participant A as Sender
  participant S as Server
  participant DB as MongoDB
  participant B as Recipient
  A->>S: message:send (recipientId, text, clientMessageId)
  S->>S: Check text, length, contact status, blocks
  S->>DB: Save message (unique per sender + clientMessageId)
  S->>DB: Update last message and activity
  S-->>A: Acknowledgement
  S-->>B: message:new
```

---

## 🛠 Problems I ran into (and how I solved them)

| Problem | What was going wrong | What I did |
| --- | --- | --- |
| **Two tabs refreshing the session at once** | Both sent a refresh request, one invalidated the other and users got logged out | Added rotation with a conditional database update, a server `SESSION_REFRESHED` signal and a single retry on the client |
| **Duplicate messages on bad networks** | A retry after a timeout could save the same message twice | Each message carries a `clientMessageId`, and a unique index makes retries safe. Reusing an ID with different content returns a conflict |
| **Two direct chats between the same people** | Opening a chat from both sides at once could create two conversations | Sorted the two user IDs into a single `directKey` with a unique index, plus recovery when a duplicate-key error hits |
| **Private photos without public URLs** | A stored image link would be open to anyone who had it | Only the file path is saved. The server checks the viewer's access, then hands out a signed URL that expires in 10 minutes |
| **Stale search results** | Typing fast let an older response overwrite a newer one | 250 ms debounce, aborting the previous request and request-ID checks |
| **Flickering theme on load** | The page showed the wrong theme for a moment | Theme tokens are CSS variables on the root, and the saved choice is applied before the UI settles |
| **Unread counts drifting** | A counter that gets incremented can go wrong | Each member stores a `lastReadMessageId`, and unread is calculated from messages after it |
| **Failed image deletions** | Replacing a photo could fail halfway on the storage side | The profile update still succeeds, and failed deletions go to a cleanup queue that an hourly worker retries |

---

## ⚡ Keeping it light

These are code-level choices. I haven't run benchmarks, so there are no speed claims here.

- **Lazy-loaded routes** so each page loads only when needed
- **Debounced, cancellable search** and duplicate-request guards on thunks
- **60-second freshness window** for people and contact lists on the client
- **Signed photo URLs cached for 9 minutes** (shorter than the 10-minute server expiry), with identical requests merged into one
- **Cursor pagination everywhere**: history defaults to 30 and caps at 100, discovery defaults to 20 and caps at 50
- **Lean queries** using `.select()` and `.lean()` on read-only paths
- **Purpose-built indexes** for pair keys, memberships, blocks, idempotency and sorting
- **Optional Redis cache** for contact lists (60 seconds). If Redis is down, it counts as a cache miss and MongoDB answers

---

## ⚠️ Honest limitations

- **No E2EE.** Message text is plain in the database
- **No rate limiting** yet, which I'd add before real public traffic
- **No automated server tests** yet, only client lint and build
- **One server process only.** Socket.IO has no shared adapter, so rooms don't carry across multiple instances
- **A privacy gap I found:** discovery search can match a profile on a bio or caption that is hidden from the viewer. The hidden text isn't shown, but the match itself leaks a hint. It needs a fix and a regression test
- **Password reset has no email provider.** Development mode returns the code directly

---

## 🗺 Roadmap

- [ ] Group chats with roles, invites and proper authorization
- [ ] Real E2EE (threat model, device keys, key verification and recovery first)
- [ ] Notifications with quiet hours and privacy-safe previews
- [ ] Multi-device session management
- [ ] Email delivery for password reset, rate limiting and abuse protection
- [ ] Redis socket adapter and queue-backed background jobs for scaling out
- [ ] Integration tests for auth rotation, contact states, authorization and idempotent messages

---

## 📚 Technical reference

<details>
<summary><strong>HTTP routes</strong> (all under <code>/api</code>)</summary>

<br />

**Auth** · `/api/auth`

| Route | Purpose |
| --- | --- |
| `POST /register` | Create account and session |
| `POST /login` | Verify credentials, start a session (replaces the old one) |
| `POST /refresh` | Rotate refresh token, return new access token |
| `POST /logout` | Revoke session, clear cookie |
| `POST /forgot-password` | Create a six-digit reset code, valid for 10 minutes |
| `POST /verify-reset-code` | Check email and code |
| `POST /reset-password` | Set new password, end the session |
| `GET /me` | Current user and profile |
| `PATCH /profile` | Update profile, optional photo (JPEG/PNG/WebP, max 500 KiB) |

**Users** · `/api/user`

| Route | Purpose |
| --- | --- |
| `GET /discover` | Search people (`query`, `sort`, `limit`, `cursor`) |
| `GET /:userId/profile` | Profile as the viewer is allowed to see it |
| `GET /photo?filePath=` | Privacy check, then signed photo URL |

**Contacts** · `/api/contact`

| Route | Purpose |
| --- | --- |
| `POST /connect/:userId` | Send or respond to a request |
| `POST` / `PATCH /approve/:userId` | Approve, or re-approve after a rejection |
| `POST /reject/:userId` | Reject a pending request |
| `DELETE /request/:userId` | Sender cancels a pending request |
| `DELETE /:userId` | Remove a contact (history is kept) |
| `GET /`, `/pending`, `/rejected` | Paginated lists |

**Blocks** · `/api/block`: `GET /`, `POST /:userId`, `DELETE /:userId`

**Conversations** · `/api/conversation`

| Route | Purpose |
| --- | --- |
| `POST /direct/:userId` | Open or restore a chat with an approved contact |
| `GET /all`, `/direct`, `/group` | Paginated conversation lists |
| `GET /:conversationId` | Conversation details (members only) |
| `GET /messages/:conversationId` | Paginated history |
| `POST /:conversationId/read` | Move the read marker to the latest message |

</details>

<details>
<summary><strong>Socket.IO events</strong></summary>

<br />

The access token goes in the handshake. The server checks the token and the active session, then joins `user:<id>` and `session:<id>` rooms.

| Event | Direction | Notes |
| --- | --- | --- |
| `message:send` | Client → server | `{ recipientId, message, clientMessageId }` |
| `message:new` | Server → recipient | Sent after the message is saved |
| `socket:error` | Server → client | Used when no acknowledgement callback exists |
| `conversation:open`, `conversation:join` | Registered on server | The current client opens chats over REST instead |

Limits: messages up to 4,000 characters, client message ID 8–80 characters.

</details>

<details>
<summary><strong>Data model</strong></summary>

<br />

```mermaid
erDiagram
  USER ||--o{ CONTACT : sends_or_receives
  USER ||--o{ BLOCK : blocks_or_is_blocked
  USER ||--o{ CONVERSATION_MEMBER : joins
  CONVERSATION ||--o{ CONVERSATION_MEMBER : has
  CONVERSATION ||--o{ MESSAGE : contains
  USER ||--o{ MESSAGE : sends
```

| Collection | Keeps | Key constraint |
| --- | --- | --- |
| `users` | Account, hashed secrets, active session ID, embedded profile | Unique email and username |
| `contacts` | Sender, receiver, status | Unique sorted `pairKey` |
| `blocks` | Blocker, blocked | Unique directed pair |
| `conversations` | Type, `directKey`, last message | Unique `directKey` for direct chats |
| `conversationMembers` | Per-user read marker and mute flag | Unique conversation + user |
| `messages` | Sender, text, `clientMessageId` | Unique sender + client ID |
| `photoCleanups` | Failed image deletions to retry | Unique file path |

Profile fields: `bio` (500 chars), `userCaption` (100), up to 20 interests (40 chars each), and independent `everyone` / `contacts` / `me` privacy for profile, photo, bio, caption, last seen and online status.

</details>

<details>
<summary><strong>Frontend routes</strong></summary>

<br />

| Path | Access | Page |
| --- | --- | --- |
| `/`, `/sign-in`, `/create-account`, `/forgot-password` | Public only | Welcome and auth |
| `/profile-setup` | Signed in | Profile setup |
| `/app` | Signed in | Chats |
| `/app/people`, `/app/people/:userId` | Signed in | Discovery and profiles |
| `/app/conversations/:conversationId` | Signed in | Direct chat |
| `/app/you` and `/app/settings/*` | Signed in | Privacy, blocked, account, appearance, notifications (preview), help |

</details>

<details>
<summary><strong>Validation rules</strong></summary>

<br />

- Name 2–50 characters, username 3–24 characters (letters, numbers, dot, underscore)
- Password: 8+ characters with a number and a symbol, hashed with bcrypt (12 rounds)
- Pagination size is bounded by middleware and cursors are validated
- One profile image per upload, with type and size checks
- All API errors share one JSON shape, and unexpected errors are hidden behind a generic message

</details>

---

## 🚀 Run it locally

Just want to try it? Use the **[live demo](https://your-live-url.com)**. To run your own copy:

```bash
npm install && npm --prefix server install && npm --prefix client install
cp server/.env.example server/.env   # add MONGO_URI, two JWT secrets, CLIENT_URL, ImageKit keys
npm run dev                          # API on :4000, client on :5173
```

MongoDB is required. Redis is optional. Existing databases need `npm --prefix server run migrate:messaging` once first.

---

## 🤖 AI-assisted engineering

AI was part of my development workflow across both the frontend and backend, helping me accelerate implementation, explore architectural approaches and debug complex issues. However, generated code was never treated as final. I continuously reviewed, refined and tested implementations, focusing on code quality, performance, security and maintainability. AI helped me move faster; engineering judgment guided what stayed.

---

## 👨‍💻 About the developer

I'm a CSE student, full-stack developer and independent builder from Ahmedabad, India. I enjoy turning ideas into real products, exploring AI-powered development and sharing my engineering journey with the developer community. enChat reflects my approach to building: iterate, question assumptions, refine the details and keep learning.

<p>
  <a href="https://rajshah.pro"><img alt="Portfolio" src="https://img.shields.io/badge/Portfolio-rajshah.pro-F57C00?style=for-the-badge" /></a>
  <a href="https://www.linkedin.com/in/rajshah-dev"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-rajshah--dev-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
  <a href="https://github.com/rajshahdev966"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-rajshahdev966-181717?style=for-the-badge&logo=github&logoColor=white" /></a>
</p>

---


<p align="center">
  <em>enChat · Just Between Us</em><br />
  Designed and built by <strong>Raj Shah</strong>
</p>