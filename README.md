# 🏠 Dormitory Room Booking Web Application


**Author:** Abdullah Ibne Alam <br />
**Date:** October 13, 2025 <br />
**Built with:** HTML5, CSS3 (Keyframes, Transitions, and Transformations) <br />
**Live Demo:** [🔗 https://abdullahibnealam.com/project/live/dormbook](https://abdullahibnealam.com/project/live/dormbook)

---

## 🕹️ Overview

A **pure CSS-based interactive dormitory room booking layout** that visually mimics the front view of a house. Each door represents a dorm room, and clicking on a door triggers a realistic open/close animation - revealing available beds inside while hiding windows for an immersive experience.

> 💡 **Note:** This repository (`dorm-book-layout`) contains only the **layout and design part**, not the backend booking system.

![Main Screen - Tariq House](screens/dorm-book.png)

---

## ✨ Key Features

- **🏡 House-Front Design:**
  The interface visually resembles a house facade, with rooms represented as doors and windows - creating an engaging and intuitive way to browse dorm rooms.

- **🚪 Interactive Door Animations:**
  Clicking a door opens it with a smooth animation, showing the beds inside. Closing the door hides the beds and restores the windows.

- **🪟 Window Interactivity:**
  Windows open and close automatically on mouse hover, adding a dynamic and realistic touch.

- **🎨 Pure CSS Implementation:**
  The entire layout and animations are built using CSS only - no JavaScript animation libraries involved.

---

## 🖼️ Screenshots

| Khalid House | Qasim House | Tariq House | Hover on Door | Clicked on Door |
|:------------:|:-----------:|:-----------:|:-------------:|:---------------:|
| ![Main Window](screens/dorm-book-khalid-house.png) | ![Main Window](screens/dorm-book-qasim-house.png) | ![Main Window](screens/dorm-book-tariq-house.png) | ![Main Window](screens/dorm-book-tariq-house-hover.png) | ![Main Window](screens/dorm-book-tariq-house-clicked.png) |


---

## 🧩 Repository Details

**Repository Name:** `dorm-book-layout` <br/>
**Purpose:** Public sharing of the CSS-based layout and animations for the Dormitory Booking interface. <br/>
**Backend System:** Not included (handled separately). <br/>

---

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/RepulsiveCoder/dorm-book-layout.git
    ```

2. **Open the layout**
   Simply open the main HTML file in any modern browser.

   ```bash
   open index.html
   ```

3. **Explore the animations**

   * Hover over windows to open/close them.
   * Click doors to reveal or hide beds inside.

---

## 📦 Repository Layout

```
dorm-book-layout/
│
├── index.html
├── styles.css
├── script.js
├── fonts/
│   ├── Maldives.css
│   ├── Malvides.otf
├── screens/
│   ├── dorm-book.png
│   ├── dorm-book-khalid-house.png
│   ├── dorm-book-qasim-house.png
│   ├── dorm-book-tariq-house.png
│   ├── dorm-book-tariq-house-hover.png
│   └── dorm-book-tariq-house-clicked.png
└── README.md
```

## 🧠 Concept Overview

The goal of this project was to design a **visually appealing and intuitive dormitory booking interface** that feels like navigating a real building - merging creative CSS design with usability.
The layout can easily be integrated with a backend system to manage:

* Room availability
* Booking status
* User authentication