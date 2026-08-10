# 🌸 Eventra

<p align="center">
  <strong>Discover. Plan. Split. Experience.</strong>
</p>

<p align="center">
  A social event discovery and group-planning platform that makes going out with friends effortless.
</p>

<p align="center">
  <a href="https://eventra-blue.vercel.app/">🚀 Live Demo</a>
  &nbsp;•&nbsp;
  <a href="https://github.com/Radhikagupta25/Eventra">💻 GitHub Repository</a>
</p>

---

## ✨ About

**Eventra** is a social event discovery and group-planning web application built around one simple idea:

> **You found the event. Eventra handles everything that happens next.**

Finding an event is usually the easy part. The real friction begins afterward — deciding who's coming, coordinating plans, managing shared expenses, figuring out the itinerary, and keeping everyone on the same page.

Eventra brings these tasks into one connected experience.

Instead of being just another event discovery platform, Eventra acts as the **social planning layer for events**.

---

## 🚀 Features

### 🔎 Event Discovery

- Browse events across multiple categories
- Search for events, artists, and venues
- Explore featured and trending events
- Discover events by location
- View detailed event information

### 👥 Plan With Friends

- Create a shared event plan
- Select friends who are attending
- Create a custom group name
- Track participant confirmation
- Invite additional friends
- Keep everyone synchronized

### 💰 Smart Expense Splitting

- Add shared expenses
- Track who paid for each expense
- Split expenses equally
- Support custom expense splitting
- Calculate individual contributions
- Track outstanding payments
- Simplify settlements between participants

### 🗓️ Shared Itinerary

- Create an event timeline
- Add activities
- Edit activities
- Remove activities
- Organize pre-event and post-event activities
- Add nearby recommendations
- Keep the entire group on the same schedule

### 📋 Group Dashboard

- View event information
- View group members
- Track confirmation status
- View expense summaries
- Check pending settlements
- Manage the shared itinerary
- Add planning notes
- Access quick actions

### ❤️ Saved Events

- Bookmark interesting events
- Access saved events
- Quickly return to events you're interested in

### 🎨 High-Fidelity UI

- Warm botanical visual identity
- Editorial typography
- Responsive web interface
- Custom event cards
- Smooth page transitions
- Micro-interactions
- Animated UI elements
- Subtle botanical animations

---

## 🧭 User Flow

```text
Discover
   ↓
Explore Events
   ↓
Event Details
   ↓
Plan With Friends
   ↓
Create Group Plan
   ↓
Group Dashboard
   ↓
 ┌───────────────┐
 ↓               ↓
Expenses      Itinerary
 ↓               ↓
Settlement    Shared Plan
```

---

## 🖥️ Main Pages

| Page                  | Description                                          |
| --------------------- | ----------------------------------------------------- |
| **Discover**          | Explore featured, trending, and recommended events   |
| **Explore**           | Search and filter available events                   |
| **Event Details**     | View event information, tickets, and social interest |
| **Create Group Plan** | Select friends and configure the shared plan         |
| **Group Dashboard**   | Manage participants, expenses, timeline, and notes   |
| **Expenses**          | Track, split, and settle group expenses              |
| **Itinerary**         | Build and manage a shared event timeline             |
| **My Plans**          | View upcoming, past, and saved plans                 |

---

## 🌸 Product Highlights

### 🔍 Discover

Explore experiences across categories such as:

* 🎵 Music
* 🏏 Sports
* 🎤 Comedy
* 💻 Technology
* 🎨 Art
* 🍕 Food
* 🧑‍🏫 Workshops

### 👥 Plan With Friends

The core differentiator of Eventra is the **Plan With Friends** experience.

Users can:

1. Select an event
2. Invite friends
3. Create a group
4. Add shared expenses
5. Choose a splitting method
6. Create a shared plan
7. Manage the entire experience together

### 💸 Expense Management

Eventra allows groups to manage shared expenses such as:

* Tickets
* Cab
* Dinner
* Parking
* Other shared expenses

The system provides a clear view of:

```text
Total Spent
     ↓
Individual Contributions
     ↓
Outstanding Amount
     ↓
Simplified Settlement
```

### 📅 Shared Itinerary

Groups can organize their entire event experience through a shared timeline:

```text
5:30 PM
Leave Campus
     ↓
6:15 PM
Reach Venue
     ↓
6:30 PM
Dinner
     ↓
7:00 PM
Event Begins
     ↓
10:15 PM
Return
```

---

## 🎨 Design System

Eventra uses a warm botanical visual identity designed to feel:

* 🌸 Social
* ✨ Premium
* 🌷 Youthful
* 🎨 Creative
* 🪻 Elegant

### Color Palette

| Color          | Hex       | Usage               |
| -------------- | --------- | -------------------- |
| Warm Ivory     | `#FFF9F6` | Main background     |
| Deep Plum      | `#6F3D5A` | Primary brand color |
| Dusty Rose     | `#D98FA8` | Accent              |
| Muted Lavender | `#A78BCE` | Secondary accent    |
| Sage           | `#718F71` | Positive states     |
| Deep Text      | `#33242D` | Primary text        |
| Muted Text     | `#806F78` | Secondary text      |

### Typography

* **Display:** Playfair Display
* **UI & Body:** Inter

---

## 🌷 Visual Language

The interface intentionally avoids generic SaaS styling.

The design focuses on:

* Warm backgrounds
* Botanical illustrations
* Editorial typography
* Soft accent colors
* Generous whitespace
* Rounded UI elements
* High-quality event imagery
* Subtle animations
* Clear visual hierarchy

---

## ✨ Interaction & Animation

Eventra uses motion to make the experience feel alive without overwhelming the user.

### Animations

* Page transitions
* Event card reveals
* Hover interactions
* Button micro-interactions
* Bookmark animations
* Modal transitions
* Friend selection
* Expense updates
* Timeline animations
* Subtle botanical movement

> **Motion should communicate, not distract.**

---

## 🛠️ Tech Stack

| Technology           | Purpose                       |
| --------------------- | ------------------------------ |
| **React**            | Frontend UI                   |
| **Vite**             | Development and build tooling |
| **Tailwind CSS**     | Styling                       |
| **React Router DOM** | Client-side routing           |
| **Framer Motion**    | Animations and transitions    |
| **Lucide React**     | Icons                         |
| **clsx**             | Conditional class utilities   |
| **tailwind-merge**   | Tailwind class merging        |
| **Vercel**           | Deployment                    |

---

## 📁 Project Structure

```text
Eventra/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   │   ├── CreatePlan.jsx
│   │   ├── EventDetails.jsx
│   │   ├── Explore.jsx
│   │   ├── Landing.jsx
│   │   ├── MyPlans.jsx
│   │   ├── PlanDashboard.jsx
│   │   ├── PlanExpenses.jsx
│   │   └── PlanItinerary.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
└── README.md
```

---

## ⚙️ Getting Started

### Clone the repository

```bash
git clone https://github.com/Radhikagupta25/Eventra.git
cd Eventra
```

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 🚀 Live Demo

**[View Eventra Live →](https://eventra-blue.vercel.app/)**

## 💻 Repository

**[View Source Code →](https://github.com/Radhikagupta25/Eventra)**

---

## 🧪 Prototype Data

Eventra currently uses locally defined dummy data for:

* Events
* Users
* Friends
* Plans
* Expenses
* Itineraries

This allows the complete product experience to be demonstrated without requiring an external backend.

---

## 🔮 Future Roadmap

* [ ] User Authentication
* [ ] Persistent User Profiles
* [ ] Real Event API Integration
* [ ] Real-time Group Collaboration
* [ ] UPI / Payment Integration
* [ ] Google Maps Integration
* [ ] Calendar Synchronization
* [ ] Push Notifications
* [ ] Personalized Event Recommendations
* [ ] AI-powered Event Suggestions
* [ ] Smart Itinerary Generation
* [ ] Friend Activity & Social Discovery
* [ ] Backend & Database Integration

---

## 💡 Why Eventra?

Traditional event platforms primarily focus on helping users **discover and book events**.

But attending an event with friends creates another problem:

> **Planning everything around the event.**

Eventra focuses on this overlooked part of the experience.

```text
Finding an Event
       +
Getting People Together
       +
Planning
       +
Expenses
       +
Itinerary
       ↓
Complete Event Experience
```

The goal is to turn:

> "Are you guys coming?"

> "Who booked the tickets?"

> "Who paid for the cab?"

> "What time are we leaving?"

> "How much do I owe you?"

into one simple shared experience.

---

## 🎯 UX Philosophy

Eventra is built around three principles:

### 1. Discover Easily

Finding something interesting should feel effortless.

### 2. Plan Together

The experience becomes collaborative as soon as friends are involved.

### 3. Remove Coordination Friction

Users shouldn't need multiple apps and endless group-chat messages to organize a single event.

---

## 🏆 Hackathon Project

Eventra was created as a high-fidelity UX-focused project for **UX Imperium**.

### Focus Areas

* User-centered design
* Social planning
* Interaction design
* Information hierarchy
* Visual design
* Micro-interactions
* End-to-end user flows
* High-fidelity prototyping

---

## 🤝 Contributing

Contributions, ideas, and improvements are welcome.

### Fork the repository

```bash
git clone https://github.com/Radhikagupta25/Eventra.git
cd Eventra
```

### Create a feature branch

```bash
git checkout -b feature/your-feature
```

### Commit your changes

```bash
git add .
git commit -m "feat: add your feature"
```

### Push your branch

```bash
git push origin feature/your-feature
```

Then open a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  Built with ❤️ by <strong>Radhika Gupta</strong>
</p>

<p align="center">
  <a href="https://eventra-blue.vercel.app/">
    🚀 Explore Eventra
  </a>
</p>
