# Random Cat Viewer

A simple web application that fetches and displays a random cat breed every time the user clicks the **View** button.

## Features

* Fetches a random cat breed from a public API
* Displays:

  * Breed Name
  * Temperament
  * Country of Origin
  * Description
  * Breed Image
* Dynamic DOM manipulation
* Responsive card-based UI
* Image hover effects
* Replaces the previous cat with a new one on each click

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6+)
* Fetch API

## Project Structure

```text
project/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## How It Works

1. User clicks the **View** button.
2. A GET request is sent to the Cat API.
3. The API response is converted to JSON.
4. Cat breed information is extracted.
5. Previous content is cleared.
6. A new card is dynamically created and displayed.

## API Endpoint

```text
https://api.freeapi.app/api/v1/public/cats/cat/random
```

## Concepts Practiced

### JavaScript

* Async/Await
* Promises
* Fetch API
* Event Listeners
* DOM Manipulation
* Dynamic Element Creation
* Template Literals

### DOM Methods

* `document.getElementById()`
* `document.createElement()`
* `element.append()`
* `element.classList.add()`
* `element.innerHTML`

### CSS

* Flexbox
* Card Layout
* Box Shadows
* Hover Effects
* Responsive Design

## Sample Information Displayed

* Name
* Temperament
* Origin
* Description
* Cat Image

## Learning Outcomes

This project helped practice:

* Consuming REST APIs
* Working with asynchronous JavaScript
* Dynamically generating UI components
* Manipulating the DOM efficiently
* Styling reusable card components
* Understanding JSON API responses

# ScreenShot
![alt text](image.png)