# Day 4 — jQuery Internship Programs

A collection of jQuery learning examples, practical assignments, and an interactive mini project created for the internship program.

## Project Sections

- **Examples** — Topic-wise demonstrations of jQuery selectors, events, effects, DOM manipulation, AJAX, validation, and dynamic content.
- **Practice Questions** — Seven practical programs based on the assigned student tasks.
- **Mini Project** — Student Management Dashboard for adding, viewing, hiding, and deleting student records.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- jQuery 3.7.1
- REST APIs and AJAX

## Project Structure

```text
.
├── index.html
├── examples/
│   ├── index.html
│   ├── 01_first_jquery.html
│   ├── 02_selectors.html
│   ├── 03_events.html
│   ├── 04_effects_hide_show_toggle.html
│   ├── 05_effects_slide.html
│   ├── 06_custom_animation.html
│   ├── 07_html_manipulation.html
│   ├── 08_text_html_val.html
│   ├── 09_dom_traversing.html
│   ├── 10_ajax_get.html
│   ├── 11_ajax_method.html
│   ├── 12_form_validation.html
│   ├── 13_dynamic_content.html
│   └── 14_load_external/
├── practice-question/
│   ├── index.html
│   ├── 01_heading_colour.html
│   ├── 02_image_gallery.html
│   ├── 03_todo_list.html
│   ├── 04_dom_traversing.html
│   ├── 05_employee_ajax.html
│   ├── 06_student_form.html
│   └── 07_product_listing.html
└── mini-project/
    ├── index.html
    ├── style.css
    └── script.js
```

## Running the Project

Because some programs use AJAX and external file loading, run the project through a local web server.

### Using Live Server in VS Code

1. Install the **Live Server** extension.
2. Open `index.html`.
3. Right-click inside the editor and select **Open with Live Server**.

### Using Node.js

```powershell
npx live-server --port=5500
```

Then open:

```text
http://localhost:5500/
```

## Practice Programs

1. Change heading colour using jQuery selectors and events
2. Image gallery using fade and slide effects
3. Dynamic To-Do List with add and delete operations
4. Highlight parent and sibling elements using DOM traversing
5. Fetch and display employee details using AJAX
6. Student registration form with validation
7. Product listing page with dynamic AJAX loading

## Mini Project Features

- Student name and email form
- Email and required-field validation
- Dynamic student record creation
- Student initials and avatars
- Record counter
- Hide and show student records
- Delete records with delegated events
- Popup success and deletion notifications
- Responsive dashboard layout

## AJAX Data Sources

The external AJAX examples use public demo APIs:

- [JSONPlaceholder](https://jsonplaceholder.typicode.com)
- [Fake Store API](https://fakestoreapi.com)

An internet connection is required for these examples.

## Author

Mohammed Faizan Khan
