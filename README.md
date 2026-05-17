# 🎓 Learnify — Online Course Platform

A full-featured online learning platform built with React, TypeScript, Redux Toolkit, and Material UI.

🚀 **Live demo:** [course-platform-app.netlify.app](https://course-platform-app.netlify.app)

## Tech Stack

- **React 18** + **TypeScript**
- **Redux Toolkit** — courses, enrollment, auth, ui (4 slices)
- **Material UI v5** — full theming, dark/light mode
- **React Router v6** — routing
- **Vite** — build tool

## Features

- 🏠 Home with hero banner, category filters, sorting, instructor sidebar
- 🔍 Search courses by title, subtitle, tags, instructor
- 📄 Course detail — curriculum accordion, outcomes, reviews, purchase card
- 🎬 Learn page — video player UI, lesson sidebar, progress tracking
- ✅ Mark lessons complete, auto-advance to next lesson
- 📊 Student dashboard — enrolled courses, progress bars, stats
- 🏆 Certificate on 100% completion
- 🔖 Wishlist (localStorage)
- 🔐 Auth — login/register (localStorage)
- 🌙 Dark/Light theme
- 📱 Fully responsive

## Getting Started

```bash
npm install
npm run dev
```

## Redux Slices

| Slice             | Responsibility                                            |
| ----------------- | --------------------------------------------------------- |
| `coursesSlice`    | Course list, filters, search, sort, wishlist              |
| `enrollmentSlice` | Enroll, complete lessons, progress tracking, certificates |
| `authSlice`       | Login, register, logout (localStorage)                    |
| `uiSlice`         | Dark/Light mode                                           |

## Pages

| Route         | Page                          |
| ------------- | ----------------------------- |
| `/`           | Home — course catalog         |
| `/course/:id` | Course detail + enrollment    |
| `/learn/:id`  | Video player + lesson sidebar |
| `/dashboard`  | My learning + stats           |
| `/auth`       | Login / Register              |
