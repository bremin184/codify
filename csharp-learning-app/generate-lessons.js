const fs = require('fs');
const path = require('path');

const basePath = path.join(__dirname, 'lessons');

const taxonomy = {
    '01-introduction': ['what-is-csharp.html', 'csharp-vs-other-languages.html', 'installing-csharp.html'],
    '02-program-structure': ['first-csharp-program.html', 'file-structure.html', 'compilation-process.html'],
    '03-syntax-basics': ['statements.html', 'code-blocks.html', 'comments.html'],
    '04-variables': ['variables-introduction.html', 'declaring-variables.html', 'multiple-variables.html', 'constants.html'],
    '05-data-types': ['primitive-types.html', 'numeric-types.html', 'type-conversion.html', 'casting-methods.html'],
    '06-operators': ['arithmetic-operators.html', 'assignment-operators.html', 'comparison-operators.html', 'logical-operators.html', 'bitwise-operators.html'],
    '07-strings': ['creating-strings.html', 'string-length.html', 'string-methods.html', 'string-interpolation.html'],
    '08-user-input': ['console-readline.html', 'converting-input.html', 'input-validation.html'],
    '09-conditionals': ['if-statement.html', 'if-else.html', 'else-if.html', 'switch-statement.html'],
    '10-loops': ['while-loop.html', 'do-while-loop.html', 'for-loop.html', 'foreach-loop.html'],
    '11-arrays': ['array-basics.html', 'accessing-elements.html', 'looping-arrays.html', 'multidimensional-arrays.html'],
    '12-methods': ['creating-methods.html', 'parameters.html', 'return-values.html', 'method-overloading.html', 'local-functions.html'],
    '13-oop-basics': ['classes-and-objects.html', 'fields-and-properties.html', 'constructors.html', 'access-modifiers.html'],
    '14-advanced-oop': ['inheritance.html', 'polymorphism.html', 'abstract-classes.html', 'interfaces.html'],
    '15-collections': ['lists.html', 'dictionaries.html', 'queues.html', 'stacks.html'],
    '16-exceptions': ['try-catch.html', 'finally.html', 'throw.html'],
    '17-file-handling': ['reading-files.html', 'writing-files.html', 'streams.html'],
    '18-databases': ['sqlite-introduction.html', 'crud-operations.html'],
    '19-linq': ['query-syntax.html', 'method-syntax.html'],
    '20-async': ['async-keyword.html', 'await-keyword.html', 'tasks.html'],
    '21-building-apps': ['console-apps.html', 'web-apis.html', 'desktop-apps.html', 'mobile-apps.html'],
    '22-advanced-topics': ['pointers.html', 'unsafe-code.html', 'memory-management.html', 'garbage-collection.html', 'threading.html'],
    '23-projects': ['calculator-project.html', 'student-database-project.html', 'file-manager-project.html', 'rest-api-project.html', 'web-app-project.html']
};

const masterTemplate = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{{TITLE}} - Offline C# Learning</title>
    <link rel="stylesheet" href="../../css/style.css">
</head>
<body>
    <div class="app-container">
        <header>
            <button class="menu-toggle" id="menuToggle">&#9776;</button>
            <h1>C# Tutorial</h1>
        </header>

        <div class="main-content">
            <!-- Sidebar -->
            <aside class="sidebar">
                <h3>C# Tutorial</h3>
                <ul>
                    <!-- To be populated dynamically by sidebar.js later if needed, or via global include -->
                    <li><a href="../../csharp_intro.html">Introduction</a></li>
                    <li><a href="../01-introduction/what-is-csharp.html">1. Introduction</a></li>
                    <li><a href="../02-program-structure/first-csharp-program.html">2. Program Structure</a></li>
                    <li><a href="../03-syntax-basics/statements.html">3. Syntax Basics</a></li>
                    <li><a href="../04-variables/variables-introduction.html">4. Variables</a></li>
                    <li><a href="../05-data-types/primitive-types.html">5. Data Types</a></li>
                    <li><a href="../06-operators/arithmetic-operators.html">6. Operators</a></li>
                    <li><a href="../07-strings/creating-strings.html">7. Strings</a></li>
                    <li><a href="../08-user-input/console-readline.html">8. User Input</a></li>
                    <li><a href="../09-conditionals/if-statement.html">9. Conditionals</a></li>
                    <li><a href="../10-loops/while-loop.html">10. Loops</a></li>
                    <li><a href="../11-arrays/array-basics.html">11. Arrays</a></li>
                    <li><a href="../12-methods/creating-methods.html">12. Methods</a></li>
                    <li><a href="../13-oop-basics/classes-and-objects.html">13. OOP Basics</a></li>
                    <li><a href="../14-advanced-oop/inheritance.html">14. Advanced OOP</a></li>
                    <li><a href="../15-collections/lists.html">15. Collections</a></li>
                    <li><a href="../16-exceptions/try-catch.html">16. Exceptions</a></li>
                    <li><a href="../17-file-handling/reading-files.html">17. File Handling</a></li>
                    <li><a href="../18-databases/sqlite-introduction.html">18. Databases</a></li>
                    <li><a href="../19-linq/query-syntax.html">19. LINQ</a></li>
                    <li><a href="../20-async/async-keyword.html">20. Async</a></li>
                    <li><a href="../21-building-apps/console-apps.html">21. Building Apps</a></li>
                    <li><a href="../22-advanced-topics/pointers.html">22. Advanced Topics</a></li>
                    <li><a href="../23-projects/calculator-project.html">23. Projects</a></li>
                </ul>
            </aside>

            <!-- Content Area -->
            <main class="content-area">
                <div class="content-inner">
                    <h2 class="topic-title">{{TITLE}}</h2>
                    
                    <p>Short introduction paragraph...</p>
                    <hr>

                    <h3 class="subtitle">Explanation Section</h3>
                    <p>Explanation text goes here...</p>
                    <hr>

                    <h3 class="subtitle">Syntax Section</h3>
                    <div class="code-box">
// Syntax example
</div>
                    <hr>

                    <h3 class="subtitle">Example Section</h3>
                    <div class="code-box">
// Code example
</div>
                    <div class="result-box">
                        <h4>Result:</h4>
                        <div class="result-output">
Output example
                        </div>
                    </div>
                    <hr>

                    <h3 class="subtitle">Explanation of Example</h3>
                    <p>Example explanation goes here...</p>
                    <hr>

                    <div class="notes-section">
                        <h4>Notes</h4>
                        <p>Important notes...</p>
                    </div>
                    <hr>

                    <h3 class="subtitle">Common Mistakes</h3>
                    <ul>
                        <li>Mistake 1</li>
                        <li>Mistake 2</li>
                    </ul>
                    <hr>

                    <h3 class="subtitle">Exercise Section</h3>
                    <p>Try it yourself...</p>

                    <div class="topic-nav-buttons">
                        <a href="#" class="nav-btn">&#8592; Previous</a>
                        <a href="#" class="nav-btn">Next &#8594;</a>
                    </div>
                </div>
            </main>
        </div>
        
        <!-- Footer -->
        <footer>
            <p>Offline C# Learning App</p>
        </footer>
    </div>
    
    <script src="../../js/navigation.js"></script>
    <script src="../../js/highlighter.js"></script>
</body>
</html>`;

function formatTitle(filename) {
    return filename
        .replace('.html', '')
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Create base lessons directory if it doesn't exist
if (!fs.existsSync(basePath)) {
    fs.mkdirSync(basePath, { recursive: true });
}

// Create components and templates folders
const dirsToCreate = [
    '../components',
    '../templates',
    '../assets/icons',
    '../assets/images/logos'
];

dirsToCreate.forEach(dir => {
    const fullPath = path.join(__dirname, dir);
    if (!fs.existsSync(fullPath)) {
        fs.mkdirSync(fullPath, { recursive: true });
    }
});

// Write the generic template for future reference
fs.writeFileSync(path.join(__dirname, '../templates/lesson-template.html'), masterTemplate.replace(/{{TITLE}}/g, 'Lesson Template'));

// Generate all folders and files
let totalFiles = 0;

for (const [folder, files] of Object.entries(taxonomy)) {
    const folderPath = path.join(basePath, folder);

    // Create chapter folder
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath);
    }

    // Create lesson files
    for (const file of files) {
        const filePath = path.join(folderPath, file);
        const title = formatTitle(file);
        const content = masterTemplate.replace(/{{TITLE}}/g, title);

        fs.writeFileSync(filePath, content);
        totalFiles++;
    }
}

console.log('Successfully created ' + Object.keys(taxonomy).length + ' chapters and ' + totalFiles + ' lesson pages.');
