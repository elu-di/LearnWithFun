const lessons = [
  {
    title: "Introduction to Programming",
    description: "Learn the basics of programming concepts and logic.",
    content: `
      <p>Programming is the process of designing and writing instructions that a computer can follow to perform specific tasks. It involves breaking down complex problems into smaller steps, thinking logically, and creating solutions that are efficient, reliable, and repeatable. Programming is not just about writing code—it’s about problem-solving, planning, and understanding how systems work.</p>
      <p><strong>Why it matters:</strong> Learning programming builds a foundation for creating websites, mobile apps, games, and software. It also teaches skills like critical thinking, attention to detail, and creativity. Even outside of software, programming concepts can help with data analysis, automation, and understanding how technology shapes the modern world.</p>
    `,
    examples: [
      "Printing 'Hello, World!' using Python or JavaScript.",
      "Creating simple arithmetic operations and understanding variables.",
    ],
    image: "assets/images/programming.jpg",
  },
  {
    title: "HTML & CSS Fundamentals",
    description: "Build web pages with structured content and beautiful style.",
    content: `
      <p>HTML (HyperText Markup Language) gives a webpage its structure and content. It defines elements like headings, paragraphs, images, links, and forms. Think of HTML as the skeleton of a webpage—it organizes content in a way that browsers can understand and display. HTML uses tags to mark elements, and elements can have attributes that provide extra information, like an image’s source (src) or a link’s destination (href).</p>
      <p>CSS (Cascading Style Sheets) controls the visual appearance of the HTML content. While HTML structures the page, CSS makes it look appealing—it defines colors, fonts, spacing, layout, and responsiveness. CSS lets you target specific elements using selectors, apply the box model (margins, borders, padding, and content), and create visually consistent designs.</p>
      <p><strong>Key points:</strong> Tags, elements, attributes, selectors, box model, colors, typography.</p>
    `,
    examples: [
      "Creating a header, paragraph, and image using HTML.",
      "Styling text color and layout using CSS.",
    ],
    image: "assets/images/html and css.jpg",
  },
  {
    title: "JavaScript Basics",
    description: "Understand interactive programming in the browser.",
    content: `
      <p>
  JavaScript allows you to make web pages interactive, respond to user actions, and manipulate the DOM.
  It can update content dynamically without reloading the page, validate forms, create animations, and control multimedia.
  With JavaScript, you can handle events like clicks, keyboard input, or mouse movements, and even communicate with servers using APIs.
  It is a versatile language that powers modern web applications, making websites more engaging, responsive, and functional.
</p>

      <p><strong>Key points:</strong> Variables, data types, operators, functions, events.</p>
    `,
    examples: [
      "Creating an alert box when a button is clicked.",
      "Changing text content dynamically using JS.",
    ],
    image: "assets/images/js.jpg",
  },
  {
    title: "Responsive Design",
    description: "Media queries, mobile-first design.",
    content: `
      <p>
  Responsive web design is a method of creating and developing web pages in such a way that they automatically adapt their layout, content, and visual elements to fit any screen size or device type, ensuring an optimal viewing experience on everything from tiny smartphones and tablets to medium-sized laptops and large desktop monitors, while maintaining usability, readability, and aesthetic appeal across all platforms and orientations.
</p>

      <p><strong>Key points:</strong> Media queries, flexible layouts, fluid images.</p>
    `,
    examples: [
      "Using @media queries to change layout on small screens.",
      "Adjusting font size and images based on device width.",
    ],
    image: "assets/images/responsive.jpg",
  },
  {
    title: "DOM Manipulation",
    description: "Selecting elements, changing content, events.",
    content: `
      <p>
  The Document Object Model, commonly known as the DOM, is a programming interface that represents the complete structure and content of a web page as a tree of objects, where each element, attribute, and piece of text can be accessed, modified, or deleted dynamically using scripts such as JavaScript, allowing developers to change the page’s layout, content, and behavior in real-time, respond to user interactions, and create highly interactive and dynamic web applications.
</p>

      <p><strong>Key points:</strong> Selecting elements, modifying content, adding event listeners.</p>
    `,
    examples: [
      "Changing paragraph text on button click.",
      "Adding a new list item dynamically.",
    ],
    image: "assets/images/DOM.png",
  },
  {
    title: "CSS Animations and Transitions",
    description: "Hover effects, smooth movement.",
    content: `
      <p>CSS allows you to animate elements and create smooth visual effects.</p>
      <p><strong>Key points:</strong> transition, transform, keyframes.</p>
    `,
    examples: [
      "Smoothly changing button color on hover.",
      "Animating a div moving across the screen.",
    ],
    image: "assets/images/css.jpg",
  },
  {
    title: "JavaScript Functions and Loops",
    description: "Writing reusable code, iteration.",
    content: `
      <p>Functions let you reuse code, loops allow you to repeat tasks efficiently.</p>
      <p><strong>Key points:</strong> function declaration, for loops, while loops, parameters.</p>
    `,
    examples: [
      "Creating a function to add two numbers.",
      "Using a loop to print numbers 1 to 10.",
    ],
    image: "assets/images/js function.jpg",
  },
  {
    title: "CSS Grid",
    description: "Two-dimensional layouts, rows and columns.",
    content: `
      <p>CSS Grid provides a powerful way to design layouts in rows and columns.</p>
      <p><strong>Key points:</strong> grid-container, grid-template-columns, grid-gap.</p>
    `,
    examples: [
      "Creating a 3-column layout with Grid.",
      "Spanning an item across multiple columns.",
    ],
    image: "assets/images/grid.jpg",
  },
  {
    title: "Event Listeners",
    description: "Clicks, hovers, form submissions.",
    content: `
      <p>Event listeners allow you to respond to user interactions.</p>
      <p><strong>Key points:</strong> addEventListener, event types, callbacks.</p>
    `,
    examples: [
      "Logging a message when a button is clicked.",
      "Validating a form on submit.",
    ],
    image: "assets/images/events.jpg",
  },
];

// DOM Elements
const lessonsContainer = document.getElementById("lessons");

// Render lesson cards
function renderLessons() {
  lessonsContainer.innerHTML = lessons
    .map(
      (lesson, index) => `
    <div class="lesson-card">
      <div class="lesson-image">
        <img src="${lesson.image}" alt="${lesson.title}">
      </div>
      <div class="lesson-content">
        <h3>${lesson.title}</h3>
        <p>${lesson.description}</p>
        <a href="#" class="btn" data-index="${index}">View Lesson</a>
      </div>
    </div>
  `
    )
    .join("");

  // Add click events to all View Lesson buttons
  document.querySelectorAll(".lesson-card .btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const lesson = lessons[btn.dataset.index];

      // Replace grid with lesson details
      lessonsContainer.innerHTML = `
        <div class="lesson-detail">
          <button class="btn btn-light" id="backBtn">← Back to Lessons</button>
          <h2>${lesson.title}</h2>
          <img class="lesson-detail-image" src="${lesson.image}" alt="${
        lesson.title
      }">
          ${lesson.content}
          <div class="lesson-examples">
            ${lesson.examples
              .map((ex) => `<p><strong>Example:</strong> ${ex}</p>`)
              .join("")}
          </div>
        </div>
      `;

      // Back button restores grid
      document.getElementById("backBtn").addEventListener("click", () => {
        renderLessons();
      });
    });
  });
}

// Initial render
renderLessons();
