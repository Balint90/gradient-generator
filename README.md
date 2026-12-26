# Linear Gradient Generator

A small browser tool for building CSS linear gradients visually and copying the finished code. The user interface is in Hungarian.

## Features

- Live preview while you edit
- Angle from 0 to 360 degrees
- Two or more colors, each with its own position and opacity
- Color positions from -100% to 200%, so a gradient can start or end outside the box
- Reorder or remove colors
- Ready-to-copy CSS under the controls

Example output:

```css
background: linear-gradient(45deg, rgba(0, 0, 255, 1) 0%, rgba(255, 0, 0, 1) 100%);
```

## Tech stack

- JavaScript with jQuery
- Bootstrap 5.3 (dark theme) and Bootstrap Icons

## Usage

There is nothing to install or build. Download the repository and open `index.html` in a browser. An internet connection is needed, because Bootstrap and jQuery load from a CDN.

## Project structure

```text
index.html             page layout and styles
assets/js/gradient.js  gradient logic and controls
```
