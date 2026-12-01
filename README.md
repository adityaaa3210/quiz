# Quizzy -- Online Quiz Website

**Created by:** Aditya Dev Shrivastava

Quizzy is a simple, responsive quiz website made using **HTML, CSS, and
JavaScript**. Users can choose a quiz category, answer multiple-choice
questions, receive instant feedback, and view their final score.

## Features

-   Three quiz categories:
    -   General Knowledge
    -   Technology
    -   Science
-   Five multiple-choice questions in each category.
-   Instant feedback after selecting an answer.
-   Correct and incorrect answers are highlighted.
-   Progress indicator while answering questions.
-   Final score and percentage after completing a quiz.
-   Options to try the quiz again or return to the home page.
-   Responsive layout for smaller screens.

## Project Files

Keep all three files in the **same folder**:

``` text
Quizzy/
├── index.html   # Website structure and page content
├── style.css    # Design, colours, layout and responsive styling
├── script.js    # Quiz questions, answer checking and score calculation
└── README.md    # Project information and instructions
```

## How to Run the Website

1.  Download or copy `index.html`, `style.css`, and `script.js` into one
    folder.
2.  Make sure the filenames are exactly the same as shown above.
3.  Open the folder in Visual Studio Code (VS Code), if you want to edit
    the project.
4.  To run the website, double-click **index.html**. It will open in
    your default web browser.
5.  Alternatively, in VS Code, install the **Live Server** extension,
    right-click `index.html`, and select **Open with Live Server**.

**No Python, Node.js, database, or additional package installation is
required** to run this project.

## How to Use Quizzy

1.  Open the website.
2.  Select **Start a quick quiz** or choose one of the three categories.
3.  Read the question and select one answer.
4.  The website will show whether your answer is correct and display a
    short explanation.
5.  Click **Next question** to continue.
6.  After the fifth question, view your score and percentage.
7.  Select **Try again** to repeat the same category or **Choose topic**
    to return to the home page.

## Technologies Used

  -----------------------------------------------------------------------
  Technology                          Purpose
  ----------------------------------- -----------------------------------
  HTML5                               Creates the structure and content
                                      of the website

  CSS3                                Controls the visual design, layout
                                      and responsive behaviour

  JavaScript                          Handles quiz questions, answer
                                      selection, feedback and scoring
  -----------------------------------------------------------------------

## Customisation

-   **Add or edit questions:** Update the question arrays in `script.js`
    under `general`, `tech`, or `science`.
-   **Change the design:** Edit colours, spacing, fonts and layout in
    `style.css`.
-   **Change page content:** Edit headings, labels and other page
    elements in `index.html`.

When adding a question in `script.js`, keep the same format:

``` javascript
[
  'Write your question here',
  ['Option A', 'Option B', 'Option C', 'Option D'],
  0,
  'Write a short explanation here.'
]
```

The number in the third position is the correct answer's zero-based
index: `0` for the first option, `1` for the second, `2` for the third,
and `3` for the fourth.

## Notes

-   The website currently contains five questions per category.
-   Quiz questions and scores are handled in the browser using
    JavaScript.
-   The project does not currently use a server, database, login system,
    or online score storage.
-   Keep `index.html`, `style.css`, and `script.js` together in the same
    folder so the linked files can load correctly.

------------------------------------------------------------------------

**Project:** Quizzy -- Mini Website Project\
**Author:** Aditya Dev Shrivastava
