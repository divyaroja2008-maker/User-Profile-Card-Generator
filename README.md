# User Profile Card Generator

A simple and responsive web application that allows users to create professional profile cards by entering their name, bio, and profile image URL.

## Project Description

The User Profile Card Generator collects user information through an HTML form and sends it to a Flask backend using a POST request with JSON data. After successful validation, the application displays a styled profile card.

## Features

- User-friendly profile creation form
- Name, bio, and image URL inputs
- Backend validation using Flask
- JSON-based POST request
- Profile card generation
- Responsive user interface
- Error messages for invalid inputs
- Safe display of user-provided text

## Technologies Used

- HTML
- CSS
- JavaScript
- Python
- Flask
- REST API
- JSON

## Validation

- All fields are required.
- Bio must not exceed 200 characters.
- Image URL must start with `https://`.

## Live Demo

https://divyaroja2008-maker.github.io/User-Profile-Card-Generator/

## GitHub Repository

https://github.com/divyaroja2008-maker/User-Profile-Card-Generator

## Backend Deployment

https://user-profile-card-generator-cuxz.onrender.com

## Project Structure

```text
User-Profile-Card-Generator/
│
├── app.py
├── index.html
├── style.css
├── script.js
├── requirements.txt
├── README.md
│
└── screenshots/
    ├── form.png
    ├── profile-card.png
    └── validation.png
```

## How to Run Locally

1. Install Python.
2. Install the required packages:

   `py -m pip install -r requirements.txt`

3. Start the Flask application:

   `py app.py`

4. Open `http://127.0.0.1:5000/` in your browser.

## Author

Developed as part of the Virtual Works Internship Task.
