---
name: awwwards-component-patterns
description: Guidelines and architectural component patterns for Awwwards-level portfolios (hero sections, magnetic buttons, image reveals, custom cursors, tour timelines, and booking sections).
---

# Awwwards Component Patterns Guidelines

This skill provides blueprint specifications for high-end circus artist and performer portfolios.

## 1. Required Portfolio Components
- **Immersive Hero Section**: Editorial typography, video reel backdrop/modal trigger, performer discipline tags, and smooth entrance animation.
- **Show & Act Cards**: Interactive cards with tilt effect, image scale on hover, discipline badge, and press quote highlights.
- **Fullscreen Gallery & Lightbox**: Masonry layout with category filtering, full-screen zero-CLS lightbox, zoom controls, and keyboard navigation.
- **Magnetic Action Buttons**: Accessible magnetic displacement effect on primary call-to-action buttons (e.g., "Book Performer", "Watch Reel").
- **Desktop Custom Cursor**: Subtle ambient cursor follower active exclusively on desktop pointer devices (`(pointer: fine)`).
- **Tour & Experience Timeline**: Interactive chronological schedule of world tours, festivals, and circus companies (e.g., Cirque du Soleil, independent galas).
- **Press & Booking Section**: Editorial press quotes, download press kit links, contact form, and direct WhatsApp booking trigger.

## 2. Component Accessibility & Usability Standards
- **Non-Destructive Magnetic Buttons**: The focus ring and DOM click targets must remain intact even when the button visuals shift magnetically.
- **Touch Device Fallbacks**: Disable custom cursor loops and heavy hover tilt on touchscreens (`@media (pointer: coarse)`).
- **Keyboard Navigation**: Ensure modals, lightboxes, and dropdowns support Escape, Tab, and Arrow key interactions.
