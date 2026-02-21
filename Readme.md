# Scroll-Driven Hero Section Animation  
### Itzfizz Digital Internship Assignment  

---

## 🚀 Live Demo
🔗 https://yourusername.github.io/your-repo-name/


---

## 📌 Project Overview

This project recreates a scroll-driven cinematic hero section inspired by the provided reference demo.

The focus of this implementation is:

- Smooth motion quality
- Scroll-based animation control
- Performance optimization
- Clean and structured code
- Responsive layout behavior

The animation is tied directly to scroll progress using GSAP ScrollTrigger, ensuring fluid and interactive motion rather than time-based autoplay animation.

---

## 🛠 Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- GSAP (GreenSock Animation Platform)
- ScrollTrigger Plugin

---

## ✨ Features Implemented

### 1️⃣ Hero Section Layout
- Full-screen (100vh) hero
- Letter-spaced headline:  
  `W E L C O M E  I T Z F I Z Z`
- Impact metrics displayed below headline
- Large cinematic main visual element

---

### 2️⃣ Initial Load Animation
- Staggered headline reveal
- Sequential stats fade-in
- Smooth easing using `power3.out`
- No abrupt transitions

---

### 3️⃣ Scroll-Based Animation (Core Feature)
- Scroll-linked animation using `scrub`
- Pinned hero section for cinematic effect
- Visual element moves, scales, and rotates based on scroll progress
- Headline scales and fades during scroll
- Stats fade out smoothly
- Background lighting expands dynamically

---

### 4️⃣ Performance Optimizations
- Animations use only `transform` and `opacity`
- Avoided layout reflows
- Used `will-change` for performance hints
- Blur effect disabled on mobile devices
- Responsive animation adjustments using media queries

---

### 5️⃣ Responsive Design
- Desktop optimized cinematic layout
- Mobile adjustments:
  - Reduced letter spacing
  - Vertical stats layout
  - Scaled-down visual
  - Lighter motion for smoother performance

---

## 📊 Additional Enhancements

- Scroll progress indicator
- Gradient lighting overlay
- Depth blur effect (desktop only)
- Clean animation timeline structure
- Stable ScrollTrigger refresh handling

---

## 📁 Project Structure
