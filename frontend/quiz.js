const { useState, useEffect } = React;

const quizBank = {
    "python": [
        { q: "Which of the following is a mutable data type in Python?", options: ["Tuple", "List", "String", "Integer"], answer: "List" },
        { q: "What is the keyword used to define a function in Python?", options: ["func", "def", "function", "define"], answer: "def" },
        { q: "What does the 'self' keyword represent in a Python class?", options: ["The class itself", "The instance of the class", "A static variable", "A global variable"], answer: "The instance of the class" },
        { q: "Which data structure is used for LIFO order?", options: ["Queue", "Stack", "Tree", "Graph"], answer: "Stack" },
        { q: "What is a decorator in Python?", options: ["A design pattern", "A class attribute", "A function that modifies another function", "A variable type"], answer: "A function that modifies another function" }
    ],
    "java": [
        { q: "What is the super class of all the classes in Java?", options: ["Main", "System", "Object", "Class"], answer: "Object" },
        { q: "Which keyword is used to inherit a class in Java?", options: ["implements", "extends", "inherits", "super"], answer: "extends" },
        { q: "What is the size of an int variable in Java?", options: ["8 bit", "16 bit", "32 bit", "64 bit"], answer: "32 bit" },
        { q: "Which of the following is NOT a Java feature?", options: ["Dynamic", "Architecture Neutral", "Use of pointers", "Object-oriented"], answer: "Use of pointers" },
        { q: "What is the extension of a Java bytecode file?", options: [".java", ".class", ".txt", ".exe"], answer: ".class" }
    ],
    "c++": [
        { q: "Which symbol is used for single-line comments in C++?", options: ["/* */", "//", "#", "--"], answer: "//" },
        { q: "What is the size of an int in C++ on most 64-bit systems?", options: ["2 bytes", "4 bytes", "8 bytes", "16 bytes"], answer: "4 bytes" },
        { q: "Which operator is used to access members of a class through a pointer?", options: [".", "->", "::", "&"], answer: "->" },
        { q: "What is a destructor in C++?", options: ["A function to create objects", "A function automatically called when an object is destroyed", "A constructor variant", "A static method"], answer: "A function automatically called when an object is destroyed" },
        { q: "What does STL stand for in C++?", options: ["Standard Template Library", "Simple Type Library", "System Tool Library", "Standard Type List"], answer: "Standard Template Library" }
    ],
    "javascript": [
        { q: "Which symbol is used for strict equality in JavaScript?", options: ["==", "===", "=", "!=="], answer: "===" },
        { q: "Which method adds a new item to the end of an array?", options: ["push()", "pop()", "shift()", "add()"], answer: "push()" },
        { q: "What is a Promise in JavaScript?", options: ["A boolean value", "An object representing eventual completion", "A function", "A syntax error"], answer: "An object representing eventual completion" },
        { q: "Which keyword is used to declare a block-scoped variable?", options: ["var", "let", "def", "int"], answer: "let" },
        { q: "What does 'typeof null' return in JavaScript?", options: ["'null'", "'undefined'", "'object'", "'boolean'"], answer: "'object'" }
    ],
    "react": [
        { q: "What hook is used to manage state in a functional component?", options: ["useEffect", "useReducer", "useState", "useMemo"], answer: "useState" },
        { q: "What does JSX stand for?", options: ["JavaScript XML", "Java Syntax Extension", "JSON X", "JavaScript X"], answer: "JavaScript XML" },
        { q: "What is used to pass data to components from outside?", options: ["state", "props", "context", "hooks"], answer: "props" },
        { q: "Which hook is used for side effects?", options: ["useEffect", "useState", "useRef", "useCallback"], answer: "useEffect" },
        { q: "What is the Virtual DOM?", options: ["A physical server", "A lightweight memory representation of the DOM", "A browser extension", "A styling library"], answer: "A lightweight memory representation of the DOM" }
    ],
    "node.js": [
        { q: "What is Node.js primarily used for?", options: ["Frontend styling", "Server-side JavaScript execution", "Database management", "Machine learning"], answer: "Server-side JavaScript execution" },
        { q: "Which module in Node.js is used to create an HTTP server?", options: ["fs", "path", "http", "net"], answer: "http" },
        { q: "What is npm?", options: ["Node Package Manager", "New Project Module", "Node Process Monitor", "Nested Package Module"], answer: "Node Package Manager" },
        { q: "Which keyword is used to import a module in Node.js (CommonJS)?", options: ["import", "require", "include", "fetch"], answer: "require" },
        { q: "Node.js is best described as:", options: ["A browser", "An event-driven, non-blocking I/O runtime", "A database engine", "A frontend framework"], answer: "An event-driven, non-blocking I/O runtime" }
    ],
    "sql": [
        { q: "Which SQL statement is used to extract data from a database?", options: ["EXTRACT", "SELECT", "GET", "OPEN"], answer: "SELECT" },
        { q: "Which keyword is used to sort the result-set?", options: ["SORT BY", "ORDER BY", "ALIGN BY", "GROUP BY"], answer: "ORDER BY" },
        { q: "What does the COUNT() function do?", options: ["Adds all values", "Counts the number of rows", "Calculates average", "Finds the max value"], answer: "Counts the number of rows" },
        { q: "How do you select all columns from a table named 'Users'?", options: ["SELECT Users", "SELECT * FROM Users", "SELECT ALL FROM Users", "EXTRACT * FROM Users"], answer: "SELECT * FROM Users" },
        { q: "Which clause is used to filter records?", options: ["FILTER", "WHERE", "HAVING", "LIMIT"], answer: "WHERE" }
    ],
    "machine learning": [
        { q: "What is supervised learning?", options: ["Training on unlabeled data", "Training on labeled input-output pairs", "Training without any data", "Reinforcement-based training"], answer: "Training on labeled input-output pairs" },
        { q: "Which metric is used to evaluate a classification model?", options: ["Mean Squared Error", "R-squared", "Accuracy / F1-score", "Sum of Squares"], answer: "Accuracy / F1-score" },
        { q: "What is overfitting in a machine learning model?", options: ["Model performs well on test but not training data", "Model performs well on training but poorly on new data", "Model is too simple", "Model has too little data"], answer: "Model performs well on training but poorly on new data" },
        { q: "What algorithm is commonly used for classification tasks?", options: ["K-Means", "Linear Regression", "Random Forest", "PCA"], answer: "Random Forest" },
        { q: "What does 'training a model' mean?", options: ["Writing the model code", "Adjusting model parameters to minimize error on training data", "Deploying the model", "Testing the model on new data"], answer: "Adjusting model parameters to minimize error on training data" }
    ],
    "data analysis": [
        { q: "Which Python library is most commonly used for data analysis?", options: ["NumPy", "Pandas", "Matplotlib", "Scikit-learn"], answer: "Pandas" },
        { q: "What does 'data cleaning' involve?", options: ["Deleting all data", "Handling missing values and fixing inconsistencies", "Visualizing data", "Training models"], answer: "Handling missing values and fixing inconsistencies" },
        { q: "What is a DataFrame in Pandas?", options: ["A type of chart", "A 2D table with rows and columns", "A list of lists", "A machine learning model"], answer: "A 2D table with rows and columns" },
        { q: "Which Pandas method shows the first few rows of a DataFrame?", options: [".tail()", ".head()", ".info()", ".describe()"], answer: ".head()" },
        { q: "What does EDA stand for?", options: ["Extended Data Analysis", "Exploratory Data Analysis", "External Data Access", "Evaluated Data Approach"], answer: "Exploratory Data Analysis" }
    ],
    "nlp": [
        { q: "What does NLP stand for?", options: ["Network Layer Protocol", "Natural Language Processing", "Numeric Logic Programming", "Neural Learning Process"], answer: "Natural Language Processing" },
        { q: "What is tokenization in NLP?", options: ["Encrypting text", "Splitting text into individual words or sentences", "Translating text", "Removing all punctuation"], answer: "Splitting text into individual words or sentences" },
        { q: "What is a stop word?", options: ["A word that ends a sentence", "A common word filtered out before processing", "A verb in a sentence", "A word with no vowels"], answer: "A common word filtered out before processing" },
        { q: "What is sentiment analysis?", options: ["Identifying grammatical errors", "Determining the emotional tone of text", "Translating languages", "Counting words"], answer: "Determining the emotional tone of text" },
        { q: "Which library is commonly used for NLP in Python?", options: ["NumPy", "NLTK / spaCy", "Pandas", "Flask"], answer: "NLTK / spaCy" }
    ],
    "aws": [
        { q: "What does AWS EC2 provide?", options: ["Object storage", "Virtual machines (compute instances)", "DNS management", "Email services"], answer: "Virtual machines (compute instances)" },
        { q: "Which AWS service is used for object storage?", options: ["EC2", "RDS", "S3", "Lambda"], answer: "S3" },
        { q: "What is AWS Lambda?", options: ["A virtual machine service", "A serverless compute service", "A database service", "A networking service"], answer: "A serverless compute service" },
        { q: "What does IAM stand for in AWS?", options: ["Internet Access Manager", "Identity and Access Management", "Instance Admin Mode", "Integrated API Module"], answer: "Identity and Access Management" },
        { q: "Which AWS service is used for managed relational databases?", options: ["DynamoDB", "S3", "RDS", "EC2"], answer: "RDS" }
    ],
    "docker": [
        { q: "What file is used to define a Docker image?", options: ["Dockerconfig", "Dockerfile", "docker.yml", "image.json"], answer: "Dockerfile" },
        { q: "Which command starts a new container?", options: ["docker start", "docker run", "docker up", "docker boot"], answer: "docker run" },
        { q: "What is a Docker image?", options: ["A running instance of a container", "A snapshot/template used to create containers", "A virtual machine", "A Docker config file"], answer: "A snapshot/template used to create containers" },
        { q: "What is a Docker compose file written in?", options: ["JSON", "XML", "YAML", "TOML"], answer: "YAML" },
        { q: "How do you list all running containers?", options: ["docker ps", "docker ls", "docker containers", "docker running"], answer: "docker ps" }
    ],
    "kubernetes": [
        { q: "What is Kubernetes used for?", options: ["Writing Python code", "Container orchestration", "Database management", "Frontend styling"], answer: "Container orchestration" },
        { q: "What is a Kubernetes Pod?", options: ["A type of virtual machine", "The smallest deployable unit containing one or more containers", "A Kubernetes database", "A network router"], answer: "The smallest deployable unit containing one or more containers" },
        { q: "Which command applies a Kubernetes configuration file?", options: ["kubectl run", "kubectl apply -f", "kubectl start", "kubectl deploy"], answer: "kubectl apply -f" },
        { q: "What does a Kubernetes Service do?", options: ["Runs a container", "Exposes Pods to network traffic", "Creates a new cluster", "Manages storage"], answer: "Exposes Pods to network traffic" },
        { q: "What is a Kubernetes Namespace?", options: ["A file path", "A logical cluster partition for resource isolation", "A database schema", "A Docker file"], answer: "A logical cluster partition for resource isolation" }
    ],
    "git": [
        { q: "Which command creates a new branch in Git?", options: ["git new branch", "git branch <name>", "git create <name>", "git fork <name>"], answer: "git branch <name>" },
        { q: "What does 'git merge' do?", options: ["Deletes a branch", "Combines two branches together", "Pushes code to remote", "Resets the repository"], answer: "Combines two branches together" },
        { q: "What does 'git pull' do?", options: ["Uploads local changes", "Downloads and integrates changes from the remote", "Creates a new commit", "Initializes a repository"], answer: "Downloads and integrates changes from the remote" },
        { q: "What is a commit in Git?", options: ["A saved snapshot of your changes", "A new branch", "A deployment step", "A merge conflict"], answer: "A saved snapshot of your changes" },
        { q: "Which command stages all changes before committing?", options: ["git commit -a", "git add .", "git push all", "git stage all"], answer: "git add ." }
    ],
    "scikit-learn": [
        { q: "What is scikit-learn primarily used for?", options: ["Web development", "Machine learning in Python", "Database management", "Data visualization"], answer: "Machine learning in Python" },
        { q: "Which function splits data into training and testing sets?", options: ["data_split()", "train_test_split()", "split_data()", "divide_data()"], answer: "train_test_split()" },
        { q: "What is a Pipeline in scikit-learn?", options: ["A data visualization tool", "A chain of processing steps and estimators", "A database connection", "A neural network layer"], answer: "A chain of processing steps and estimators" },
        { q: "Which class is used for Logistic Regression in scikit-learn?", options: ["LinearRegression", "LogisticRegression", "LogRegression", "SKLogistic"], answer: "LogisticRegression" },
        { q: "What does 'fit()' do in a scikit-learn model?", options: ["Tests the model", "Trains the model on the data", "Predicts outcomes", "Evaluates accuracy"], answer: "Trains the model on the data" }
    ],
    "tensorflow": [
        { q: "What is TensorFlow primarily used for?", options: ["Web development", "Deep learning and neural networks", "Database queries", "UI design"], answer: "Deep learning and neural networks" },
        { q: "What is a Tensor in TensorFlow?", options: ["A layer in a neural network", "A multi-dimensional array of data", "A database table", "A model parameter"], answer: "A multi-dimensional array of data" },
        { q: "What is Keras in relation to TensorFlow?", options: ["A separate ML library", "A high-level API for building neural networks on top of TensorFlow", "A data pipeline tool", "A deployment framework"], answer: "A high-level API for building neural networks on top of TensorFlow" },
        { q: "Which method is used to train a Keras model?", options: [".train()", ".fit()", ".run()", ".learn()"], answer: ".fit()" },
        { q: "What does 'epoch' mean when training a neural network?", options: ["One neuron in the network", "One full pass of the training data through the model", "A learning rate value", "A batch of data"], answer: "One full pass of the training data through the model" }
    ],
    "pytorch": [
        { q: "What is PyTorch primarily used for?", options: ["Web frameworks", "Deep learning research and production", "Database design", "Frontend development"], answer: "Deep learning research and production" },
        { q: "What is a PyTorch Tensor?", options: ["A type of database", "A multi-dimensional array with GPU support, similar to NumPy", "A neural network layer", "A loss function"], answer: "A multi-dimensional array with GPU support, similar to NumPy" },
        { q: "What is autograd in PyTorch?", options: ["A GUI tool", "An automatic differentiation engine for computing gradients", "A dataset loader", "A model deployment tool"], answer: "An automatic differentiation engine for computing gradients" },
        { q: "Which class do you subclass to create a custom neural network in PyTorch?", options: ["torch.Model", "nn.Module", "torch.Layer", "nn.Network"], answer: "nn.Module" },
        { q: "How do you perform a forward pass in PyTorch?", options: ["model.backward()", "Call the model directly like a function: model(x)", "model.compute()", "model.run()"], answer: "Call the model directly like a function: model(x)" }
    ],
    "fastapi": [
        { q: "What type of framework is FastAPI?", options: ["Frontend JavaScript framework", "Python web framework for building APIs", "Database ORM", "Cloud platform"], answer: "Python web framework for building APIs" },
        { q: "What is the command to run a FastAPI app with auto-reload?", options: ["fastapi run", "uvicorn main:app --reload", "python run app", "flask run"], answer: "uvicorn main:app --reload" },
        { q: "What are Pydantic models used for in FastAPI?", options: ["Database migrations", "Data validation and serialization", "Routing", "Authentication"], answer: "Data validation and serialization" },
        { q: "Which decorator defines a GET endpoint in FastAPI?", options: ["@app.get()", "@route.get()", "@api.get()", "@endpoint.get()"], answer: "@app.get()" },
        { q: "Where can you view auto-generated API docs in FastAPI?", options: ["/api", "/swagger", "/docs", "/help"], answer: "/docs" }
    ],
    "flask": [
        { q: "Flask is best described as a __________ framework.", options: ["Full-stack", "Micro web", "Database", "Frontend"], answer: "Micro web" },
        { q: "Which decorator is used to define a route in Flask?", options: ["@app.route()", "@app.url()", "@route.add()", "@flask.route()"], answer: "@app.route()" },
        { q: "What does 'debug=True' do when running a Flask app?", options: ["Disables the server", "Enables auto-reload and detailed error pages", "Runs tests", "Connects to a database"], answer: "Enables auto-reload and detailed error pages" },
        { q: "Which object in Flask represents the current HTTP request?", options: ["flask.response", "flask.request", "flask.session", "flask.context"], answer: "flask.request" },
        { q: "What is Flask's default template engine?", options: ["Mako", "Jinja2", "Mustache", "Handlebars"], answer: "Jinja2" }
    ],
    "django": [
        { q: "What type of framework is Django?", options: ["Micro framework", "Full-stack web framework", "Frontend framework", "Database engine"], answer: "Full-stack web framework" },
        { q: "What does the Django ORM allow you to do?", options: ["Style web pages", "Interact with databases using Python objects", "Deploy apps to the cloud", "Write JavaScript"], answer: "Interact with databases using Python objects" },
        { q: "What is the purpose of 'manage.py' in Django?", options: ["Define URL routes", "A command-line tool for managing Django projects", "Connect to a database", "Define HTML templates"], answer: "A command-line tool for managing Django projects" },
        { q: "What does MTV stand for in Django's architecture?", options: ["Model Template View", "Module Type Value", "Main Template Variable", "Module Test View"], answer: "Model Template View" },
        { q: "Which command creates database tables from Django models?", options: ["python manage.py syncdb", "python manage.py migrate", "python manage.py createtables", "django run migrations"], answer: "python manage.py migrate" }
    ],
    "html": [
        { q: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High-Level Text Machine Language", "Hyperlink Text Mode Language", "Home Tool Markup Language"], answer: "Hyper Text Markup Language" },
        { q: "Which tag is used to create a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: "<a>" },
        { q: "What is the correct HTML element for the largest heading?", options: ["<h6>", "<heading>", "<h1>", "<head>"], answer: "<h1>" },
        { q: "Which attribute provides alternative text for an image?", options: ["title", "src", "alt", "name"], answer: "alt" },
        { q: "What is the correct way to create an unordered list in HTML?", options: ["<ol>", "<ul>", "<list>", "<dl>"], answer: "<ul>" }
    ],
    "css": [
        { q: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style Sheets", "Colorful Style Sheets"], answer: "Cascading Style Sheets" },
        { q: "Which property changes the background color?", options: ["color", "bgcolor", "background-color", "fill"], answer: "background-color" },
        { q: "How do you select an element with id 'demo'?", options: [".demo", "#demo", "demo", "*demo"], answer: "#demo" },
        { q: "Which is the correct CSS syntax?", options: ["body {color: black;}", "{body;color:black;}", "{body:color=black;}", "body:color=black;"], answer: "body {color: black;}" },
        { q: "Which CSS property controls the text size?", options: ["font-style", "text-size", "font-size", "text-style"], answer: "font-size" }
    ],
    "agile": [
        { q: "What is the core principle of Agile development?", options: ["Deliver software in one big release", "Deliver working software in small, frequent iterations", "Write extensive documentation first", "Avoid customer feedback"], answer: "Deliver working software in small, frequent iterations" },
        { q: "How long is a typical Agile sprint?", options: ["6 months", "1 year", "1-4 weeks", "1 day"], answer: "1-4 weeks" },
        { q: "What is a 'retrospective' in Agile?", options: ["A final project delivery", "A team meeting to reflect and improve after a sprint", "A planning session for the next year", "A code review process"], answer: "A team meeting to reflect and improve after a sprint" },
        { q: "Which role in Scrum removes impediments for the team?", options: ["Product Owner", "Developer", "Scrum Master", "Stakeholder"], answer: "Scrum Master" },
        { q: "What is a user story in Agile?", options: ["A technical specification document", "A short description of a feature from the user's perspective", "A bug report", "A sprint summary"], answer: "A short description of a feature from the user's perspective" }
    ],
    "linux": [
        { q: "Which command lists files in a directory?", options: ["dir", "ls", "list", "show"], answer: "ls" },
        { q: "What does 'chmod 755 file.sh' do?", options: ["Deletes the file", "Sets read/write/execute for owner and read/execute for others", "Renames the file", "Moves the file"], answer: "Sets read/write/execute for owner and read/execute for others" },
        { q: "Which command shows running processes in Linux?", options: ["tasklist", "ps aux", "show process", "proc list"], answer: "ps aux" },
        { q: "What is the root directory in Linux?", options: ["/home", "/root", "/", "/sys"], answer: "/" },
        { q: "Which command searches for text inside a file?", options: ["find", "search", "grep", "locate"], answer: "grep" }
    ],
    "ci/cd": [
        { q: "What does CI/CD stand for?", options: ["Code Integration / Code Deployment", "Continuous Integration / Continuous Delivery", "Central Infrastructure / Central Deployment", "Container Integration / Container Deployment"], answer: "Continuous Integration / Continuous Delivery" },
        { q: "What is the main benefit of CI?", options: ["Writing code faster", "Automatically building and testing code on every commit", "Designing the UI", "Managing servers manually"], answer: "Automatically building and testing code on every commit" },
        { q: "Which of the following is a popular CI/CD tool?", options: ["Photoshop", "Jenkins", "Excel", "Figma"], answer: "Jenkins" },
        { q: "What is a 'pipeline' in CI/CD?", options: ["A database connection string", "An automated sequence of steps to build, test, and deploy code", "A type of Git branch", "A Docker container"], answer: "An automated sequence of steps to build, test, and deploy code" },
        { q: "What does 'Continuous Deployment' mean?", options: ["Code is manually reviewed before release", "Every change that passes tests is automatically deployed to production", "Code is deployed once a year", "Deployment requires manager approval"], answer: "Every change that passes tests is automatically deployed to production" }
    ],
    "terraform": [
        { q: "What is Terraform used for?", options: ["Frontend development", "Infrastructure as Code (IaC)", "Database management", "Machine learning"], answer: "Infrastructure as Code (IaC)" },
        { q: "Which command initializes a Terraform project?", options: ["terraform start", "terraform init", "terraform setup", "terraform begin"], answer: "terraform init" },
        { q: "What does 'terraform plan' do?", options: ["Applies changes immediately", "Shows what changes will be made without applying them", "Destroys all resources", "Initializes providers"], answer: "Shows what changes will be made without applying them" },
        { q: "What language is Terraform configuration written in?", options: ["YAML", "JSON only", "HCL (HashiCorp Configuration Language)", "XML"], answer: "HCL (HashiCorp Configuration Language)" },
        { q: "What is a Terraform 'state file'?", options: ["A log of errors", "A file that tracks the current state of managed infrastructure", "A Docker configuration", "A deployment script"], answer: "A file that tracks the current state of managed infrastructure" }
    ],
    "figma": [
        { q: "What is Figma primarily used for?", options: ["Writing backend APIs", "UI/UX design and prototyping", "Database design", "Machine learning"], answer: "UI/UX design and prototyping" },
        { q: "What is a 'component' in Figma?", options: ["A line of code", "A reusable design element", "A color palette", "A font file"], answer: "A reusable design element" },
        { q: "What does 'auto layout' in Figma help with?", options: ["Generating code automatically", "Responsive and dynamic layouts for frames", "Animating designs", "Exporting assets"], answer: "Responsive and dynamic layouts for frames" },
        { q: "What is a prototype in Figma?", options: ["A final production app", "An interactive simulation of the UI flow", "A design document", "A color guide"], answer: "An interactive simulation of the UI flow" },
        { q: "How does Figma enable team collaboration?", options: ["By using email attachments", "Through real-time cloud-based editing", "By saving files locally", "Through desktop sync only"], answer: "Through real-time cloud-based editing" }
    ],
    "wireframing": [
        { q: "What is a wireframe in design?", options: ["A fully designed mockup", "A low-fidelity skeletal layout of a page or app", "A frontend code template", "A final prototype"], answer: "A low-fidelity skeletal layout of a page or app" },
        { q: "What is the main purpose of wireframing?", options: ["To add colors and branding", "To plan structure and layout before full design", "To write HTML", "To finalize typography"], answer: "To plan structure and layout before full design" },
        { q: "Which of the following is a wireframing tool?", options: ["VS Code", "Balsamiq / Figma", "GitHub", "Docker"], answer: "Balsamiq / Figma" },
        { q: "Low-fidelity wireframes are:", options: ["Fully interactive", "Basic sketches with minimal detail", "Pixel-perfect designs", "Production-ready prototypes"], answer: "Basic sketches with minimal detail" },
        { q: "What should a wireframe NOT typically include?", options: ["Page structure", "Navigation elements", "Detailed visual design and colors", "Content placeholders"], answer: "Detailed visual design and colors" }
    ],
    "prototyping": [
        { q: "What is the goal of a prototype?", options: ["To write final production code", "To simulate the product experience for testing", "To design the database schema", "To write user stories"], answer: "To simulate the product experience for testing" },
        { q: "What is a high-fidelity prototype?", options: ["A simple paper sketch", "A detailed, interactive simulation close to the final product", "A code snippet", "A wireframe"], answer: "A detailed, interactive simulation close to the final product" },
        { q: "What does prototype testing help you do?", options: ["Write unit tests", "Gather user experience and usability feedback before development", "Run code reviews", "Do load testing"], answer: "Gather user experience and usability feedback before development" },
        { q: "What type of feedback do prototypes help gather?", options: ["Server performance metrics", "User experience and usability feedback", "Database query speed", "Code quality feedback"], answer: "User experience and usability feedback" },
        { q: "Which tool is commonly used to create interactive prototypes?", options: ["MySQL", "Figma / InVision", "Jenkins", "Kubernetes"], answer: "Figma / InVision" }
    ],
    "user research": [
        { q: "What is the purpose of user research?", options: ["To write code faster", "To understand user needs, behaviors, and pain points", "To design databases", "To manage cloud servers"], answer: "To understand user needs, behaviors, and pain points" },
        { q: "What is a user interview?", options: ["A job interview for developers", "A qualitative conversation with a user to understand their experience", "A survey form", "A usability test"], answer: "A qualitative conversation with a user to understand their experience" },
        { q: "What does a usability test measure?", options: ["Server performance", "How easily users can complete tasks with a product", "Code coverage", "Database queries"], answer: "How easily users can complete tasks with a product" },
        { q: "What is a 'persona' in UX design?", options: ["A real user's account", "A fictional character representing a user archetype", "A list of features", "A product roadmap"], answer: "A fictional character representing a user archetype" },
        { q: "Quantitative user research methods include:", options: ["User interviews", "Focus groups", "Surveys and analytics", "Card sorting only"], answer: "Surveys and analytics" }
    ],
    "jira": [
        { q: "What is Jira primarily used for?", options: ["Writing code", "Project and issue tracking", "UI design", "Database management"], answer: "Project and issue tracking" },
        { q: "What is an 'Epic' in Jira?", options: ["A small bug fix", "A large body of work made up of multiple stories or tasks", "A sprint goal", "A team member"], answer: "A large body of work made up of multiple stories or tasks" },
        { q: "What does a 'Sprint' represent in Jira?", options: ["A final product release", "A time-boxed period for completing a set of tasks", "A code repository", "A type of report"], answer: "A time-boxed period for completing a set of tasks" },
        { q: "What is a 'backlog' in Jira?", options: ["A list of completed tasks", "A prioritized list of tasks and issues not yet started", "A Jira dashboard", "A code branch"], answer: "A prioritized list of tasks and issues not yet started" },
        { q: "What is a 'workflow' in Jira?", options: ["A deployment pipeline", "A sequence of statuses an issue moves through", "A team meeting agenda", "A Git branching strategy"], answer: "A sequence of statuses an issue moves through" }
    ],
    "scrum": [
        { q: "What is the Scrum framework used for?", options: ["Data science", "Agile project management", "Infrastructure management", "Database design"], answer: "Agile project management" },
        { q: "What is a 'Daily Scrum'?", options: ["A day-long planning session", "A short daily meeting to sync on progress and blockers", "A weekly retrospective", "A sprint review"], answer: "A short daily meeting to sync on progress and blockers" },
        { q: "Who owns the product backlog in Scrum?", options: ["Scrum Master", "Developer", "Product Owner", "Stakeholder"], answer: "Product Owner" },
        { q: "What happens during a Sprint Review?", options: ["The team plans the next sprint", "The team demonstrates completed work to stakeholders", "The team reflects on their process", "The Product Owner writes user stories"], answer: "The team demonstrates completed work to stakeholders" },
        { q: "What is the 'Definition of Done' in Scrum?", options: ["A list of pending tasks", "A shared agreement on criteria that must be met for work to be complete", "A sprint planning checklist", "A deployment plan"], answer: "A shared agreement on criteria that must be met for work to be complete" }
    ],
    "product strategy": [
        { q: "What is a product roadmap?", options: ["A list of bugs", "A high-level visual plan of a product's direction and goals over time", "A code architecture diagram", "A user research report"], answer: "A high-level visual plan of a product's direction and goals over time" },
        { q: "What is an MVP?", options: ["Most Valuable Player", "Minimum Viable Product", "Maximum Variable Process", "Many Varied Parts"], answer: "Minimum Viable Product" },
        { q: "Which metric best tracks user retention?", options: ["Pageviews", "Daily Active Users (DAU)", "Bounce Rate", "Server Uptime"], answer: "Daily Active Users (DAU)" },
        { q: "What does 'product-market fit' mean?", options: ["A product that fits in the market physically", "A product that satisfies a strong market demand", "A product with the best UI", "A product with the highest price"], answer: "A product that satisfies a strong market demand" },
        { q: "What framework is commonly used to prioritize product features?", options: ["SOLID", "RICE / MoSCoW", "ACID", "REST"], answer: "RICE / MoSCoW" }
    ],
    "communication": [
        { q: "What is active listening in professional communication?", options: ["Waiting for your turn to speak", "Fully concentrating, understanding, and responding to the speaker", "Taking notes only", "Nodding without understanding"], answer: "Fully concentrating, understanding, and responding to the speaker" },
        { q: "What is the most important factor in written professional communication?", options: ["Using complex vocabulary", "Clarity and conciseness", "Length of the message", "Using bullet points only"], answer: "Clarity and conciseness" },
        { q: "How should you handle a disagreement with a colleague professionally?", options: ["Ignore them", "Address it privately and respectfully, focusing on the issue", "Escalate immediately to management", "Post about it publicly"], answer: "Address it privately and respectfully, focusing on the issue" },
        { q: "What is non-verbal communication?", options: ["Written emails", "Messages conveyed through body language, facial expressions, and tone", "Silent reading", "Typing on a keyboard"], answer: "Messages conveyed through body language, facial expressions, and tone" },
        { q: "What does 'stakeholder communication' involve?", options: ["Talking only to your direct team", "Keeping all relevant parties informed about project status and decisions", "Sending automated reports", "Only presenting at final delivery"], answer: "Keeping all relevant parties informed about project status and decisions" }
    ],
    "c": [
        { q: "Which of the following is used to allocate memory dynamically in C?", options: ["malloc()", "new", "alloc()", "make()"], answer: "malloc()" },
        { q: "What is the correct way to declare a pointer in C?", options: ["int* ptr;", "int ptr*;", "pointer ptr;", "int &ptr;"], answer: "int* ptr;" },
        { q: "Which function is used to free dynamically allocated memory in C?", options: ["free()", "delete", "release()", "clear()"], answer: "free()" },
        { q: "What does the operator '&' do in C?", options: ["Returns the address of a variable", "Returns the value of a pointer", "Performs logical AND", "Dereferences a pointer"], answer: "Returns the address of a variable" },
        { q: "What is the size of a char data type in C?", options: ["1 byte", "2 bytes", "4 bytes", "8 bytes"], answer: "1 byte" }
    ],
    "binary search": [
        { q: "What is the time complexity of Binary Search in the worst case?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: "O(log n)" },
        { q: "What is the prerequisite for applying Binary Search on an array?", options: ["The array must be sorted", "The array must be unsorted", "The array size must be even", "The array must contain only integers"], answer: "The array must be sorted" },
        { q: "How is the search space reduced in each step of Binary Search?", options: ["By half", "By one element", "By a factor of 10", "It depends on the target element"], answer: "By half" },
        { q: "In Binary Search, if the target is greater than the middle element, where do we search next?", options: ["Right half", "Left half", "The whole array again", "We stop the search"], answer: "Right half" },
        { q: "Which of the following is a classic application of binary search?", options: ["Finding an item in a sorted phonebook", "Sorting a list", "Traversing a graph", "Creating a database index"], answer: "Finding an item in a sorted phonebook" }
    ],
    "quicksort": [
        { q: "What is the worst-case time complexity of Quicksort?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"], answer: "O(n^2)" },
        { q: "What is the average-case time complexity of Quicksort?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"], answer: "O(n log n)" },
        { q: "What is the key element used to partition the array in Quicksort?", options: ["Pivot", "Index", "Median", "Root"], answer: "Pivot" },
        { q: "Quicksort is an implementation of which design paradigm?", options: ["Greedy approach", "Dynamic programming", "Divide and conquer", "Backtracking"], answer: "Divide and conquer" },
        { q: "Which partitioning scheme is commonly used in Quicksort?", options: ["Lomuto or Hoare partition", "Binary partition", "Merge partition", "Sequential partition"], answer: "Lomuto or Hoare partition" }
    ],
    "dijkstra's algorithm": [
        { q: "What is the main purpose of Dijkstra's Algorithm?", options: ["To find the shortest path in a weighted graph", "To find the minimum spanning tree", "To detect cycles in a graph", "To sort a list of numbers"], answer: "To find the shortest path in a weighted graph" },
        { q: "Dijkstra's algorithm cannot handle which of the following graph properties?", options: ["Negative edge weights", "Directed edges", "Unconnected vertices", "Cycles"], answer: "Negative edge weights" },
        { q: "Which data structure is typically used to optimize Dijkstra's algorithm?", options: ["Stack", "Queue", "Priority Queue / Min-Heap", "Hash Table"], answer: "Priority Queue / Min-Heap" },
        { q: "What is the time complexity of Dijkstra's algorithm using a binary heap?", options: ["O(V)", "O(E log V)", "O(V^2)", "O(V + E)"], answer: "O(E log V)" },
        { q: "Dijkstra's algorithm uses a greedy approach. What does this mean?", options: ["It makes the locally optimal choice at each step", "It backtracks to find better choices", "It checks all paths simultaneously", "It works only on binary trees"], answer: "It makes the locally optimal choice at each step" }
    ],
    "backtracking": [
        { q: "Backtracking is best described as:", options: ["An incremental depth-first search for a solution", "A breadth-first search on a queue", "A greedy local optimization method", "An iterative sorting technique"], answer: "An incremental depth-first search for a solution" },
        { q: "Which of the following problems is commonly solved using backtracking?", options: ["N-Queens Problem", "Matrix Multiplication", "Binary Search", "Fibonacci Numbers"], answer: "N-Queens Problem" },
        { q: "When does a backtracking algorithm discard a partial solution?", options: ["When it determines the solution cannot lead to a valid final solution", "When it finds any solution", "After checking all possible paths", "When memory limit is reached"], answer: "When it determines the solution cannot lead to a valid final solution" },
        { q: "What programming technique is backtracking heavily dependent on?", options: ["Recursion", "Iterative loops only", "Multi-threading", "Pointer arithmetic"], answer: "Recursion" },
        { q: "What is the state space tree in backtracking?", options: ["A tree representing all possible states or choices", "A binary search tree of inputs", "A tree showing inheritance of classes", "A directory structure of code"], answer: "A tree representing all possible states or choices" }
    ],
    "divide-and-conquer": [
        { q: "Which of the following sorting algorithms uses the divide-and-conquer strategy?", options: ["Bubble Sort", "Merge Sort", "Insertion Sort", "Selection Sort"], answer: "Merge Sort" },
        { q: "What are the three steps in the divide-and-conquer paradigm?", options: ["Divide, Conquer, and Combine", "Split, Sort, and Search", "Parse, Process, and Print", "Initialize, Loop, and Terminate"], answer: "Divide, Conquer, and Combine" },
        { q: "How does the divide-and-conquer approach solve a problem?", options: ["By breaking it down into smaller subproblems of the same type", "By guessing and checking", "By caching previous results to avoid recomputation", "By trying all possible combinations sequentially"], answer: "By breaking it down into smaller subproblems of the same type" },
        { q: "What is the time complexity of solving a problem using Merge Sort?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"], answer: "O(n log n)" },
        { q: "Which algorithm design technique is different from divide-and-conquer because it stores the results of subproblems?", options: ["Dynamic Programming", "Greedy Algorithms", "Backtracking", "Brute Force"], answer: "Dynamic Programming" }
    ],
    "bash": [
        { q: "What is Bash?", options: ["A database server", "A Unix shell and command language", "A Python compiler", "A text editor"], answer: "A Unix shell and command language" },
        { q: "Which command is used to display the current working directory in Bash?", options: ["pwd", "dir", "cd", "ls"], answer: "pwd" },
        { q: "How do you define a variable in a Bash script?", options: ["myvar = 'val'", "myvar='val'", "set myvar 'val'", "let myvar = 'val'"], answer: "myvar='val'" },
        { q: "What does the 'echo' command do in Bash?", options: ["Deletes a file", "Prints text to the terminal", "Repeats the last command", "Listens for network traffic"], answer: "Prints text to the terminal" },
        { q: "How do you make a bash script executable?", options: ["chmod +x script.sh", "run script.sh", "bash script.sh", "make script.sh"], answer: "chmod +x script.sh" }
    ],
    "visual studio": [
        { q: "Visual Studio is primarily classified as a(n):", options: ["Text Editor", "Integrated Development Environment (IDE)", "Compiler", "Operating System"], answer: "Integrated Development Environment (IDE)" },
        { q: "Which company develops Visual Studio?", options: ["Apple", "Google", "Microsoft", "Oracle"], answer: "Microsoft" },
        { q: "What is the shortcut to compile and run a project in Visual Studio?", options: ["Ctrl + F5", "Ctrl + C", "Alt + Enter", "F1"], answer: "Ctrl + F5" },
        { q: "Which of the following languages is natively supported with rich tooling in Visual Studio?", options: ["C# / C++", "Swift", "PHP only", "Bash only"], answer: "C# / C++" },
        { q: "What is NuGet in Visual Studio?", options: ["A package manager for .NET", "A database engine", "A compiler utility", "A testing framework"], answer: "A package manager for .NET" }
    ],
    "netbeans": [
        { q: "NetBeans is a popular open-source IDE primarily used for development in which language?", options: ["Java", "Python", "Swift", "Ruby"], answer: "Java" },
        { q: "Who currently governs the Apache NetBeans project?", options: ["Oracle", "Apache Software Foundation", "Sun Microsystems", "Microsoft"], answer: "Apache Software Foundation" },
        { q: "NetBeans provides out-of-the-box support for which build systems?", options: ["Maven and Gradle", "npm and webpack", "pip and setuptools", "make and cmake"], answer: "Maven and Gradle" },
        { q: "What feature in NetBeans helps design desktop GUI interfaces visually?", options: ["Swing GUI Builder (Matisse)", "JavaFX Composer", "Visual Editor", "Figma integration"], answer: "Swing GUI Builder (Matisse)" },
        { q: "How are additional features or language support added to NetBeans?", options: ["Through Plugins", "By rebuilding the source code", "Via npm packages", "Using command line scripts"], answer: "Through Plugins" }
    ],
    "android studio": [
        { q: "Android Studio is the official IDE for Android app development, built on:", options: ["JetBrains IntelliJ IDEA", "Eclipse", "Visual Studio Code", "NetBeans"], answer: "JetBrains IntelliJ IDEA" },
        { q: "Which build automation system is used by Android Studio?", options: ["Gradle", "Maven", "Ant", "make"], answer: "Gradle" },
        { q: "What are the two primary programming languages supported for Android development in Android Studio?", options: ["Java and Kotlin", "C# and F#", "Swift and Objective-C", "Python and JavaScript"], answer: "Java and Kotlin" },
        { q: "What is the purpose of the Android Virtual Device (AVD) Manager in Android Studio?", options: ["To create and configure emulators for testing apps", "To manage project dependencies", "To publish apps to Google Play", "To edit XML layouts"], answer: "To create and configure emulators for testing apps" },
        { q: "Which tool in Android Studio is used to inspect the UI layout hierarchy?", options: ["Layout Inspector", "Logcat", "Profiler", "Device Explorer"], answer: "Layout Inspector" }
    ],
    "mysql": [
        { q: "What is MySQL?", options: ["A relational database management system", "A programming language", "A cloud hosting platform", "A web server"], answer: "A relational database management system" },
        { q: "Which SQL clause is used to filter group results in MySQL?", options: ["WHERE", "HAVING", "GROUP BY", "ORDER BY"], answer: "HAVING" },
        { q: "Which engine is the default storage engine for MySQL (version 5.5 and later)?", options: ["InnoDB", "MyISAM", "Memory", "CSV"], answer: "InnoDB" },
        { q: "What command is used to display the structure of a table in MySQL?", options: ["DESCRIBE tableName;", "SHOW tableName;", "SELECT structure FROM tableName;", "INFO tableName;"], answer: "DESCRIBE tableName;" },
        { q: "How do you select unique values from a column in MySQL?", options: ["SELECT UNIQUE col FROM table;", "SELECT DISTINCT col FROM table;", "SELECT DIFFERENT col FROM table;", "SELECT ONLY col FROM table;"], answer: "SELECT DISTINCT col FROM table;" }
    ],
    "hadoop": [
        { q: "What is Apache Hadoop?", options: ["A web server", "A framework for distributed storage and processing of large datasets", "A relational database", "An operating system"], answer: "A framework for distributed storage and processing of large datasets" },
        { q: "What are the two core components of Apache Hadoop?", options: ["HDFS and MapReduce", "Spark and Kafka", "Hive and Pig", "MySQL and Docker"], answer: "HDFS and MapReduce" },
        { q: "What does HDFS stand for?", options: ["Hadoop Distributed File System", "High-speed Data File Storage", "Hadoop Data Flow System", "Hybrid Distributed File Structure"], answer: "Hadoop Distributed File System" },
        { q: "In Hadoop MapReduce, what is the role of the Map phase?", options: ["To filter and sort data", "To aggregate data", "To write data to local disk only", "To draw geographical maps"], answer: "To filter and sort data" },
        { q: "Which Hadoop component coordinates distributed applications and manages cluster resources?", options: ["YARN", "HDFS", "Hive", "ZooKeeper"], answer: "YARN" }
    ],
    "maven": [
        { q: "What is Apache Maven?", options: ["A build automation and project management tool", "A Java web framework", "A database system", "A container tool"], answer: "A build automation and project management tool" },
        { q: "What is the main configuration file used in a Maven project?", options: ["pom.xml", "build.gradle", "package.json", "maven.config"], answer: "pom.xml" },
        { q: "In Maven's project object model (POM), what does 'dependencies' specify?", options: ["External libraries required by the project", "The compiler version", "The project build steps", "The output directory"], answer: "External libraries required by the project" },
        { q: "Which Maven command cleans the target directory and compiles the code?", options: ["mvn clean compile", "mvn clean install", "mvn clean package", "mvn setup compile"], answer: "mvn clean compile" },
        { q: "What is the default local repository location for Maven on Windows?", options: ["C:\\Users\\<username>\\.m2", "C:\\Program Files\\Maven", "C:\\Maven\\repo", "C:\\Users\\<username>\\AppData\\Local\\Maven"], answer: "C:\\Users\\<username>\\.m2" }
    ],
    "powershell": [
        { q: "What is Microsoft PowerShell?", options: ["A task automation framework and scripting language", "A graphic design tool", "A database engine", "A text editing environment"], answer: "A task automation framework and scripting language" },
        { q: "What are the commands in PowerShell called?", options: ["Cmdlets", "Functions only", "Scripts only", "Macros"], answer: "Cmdlets" },
        { q: "Which file extension is used for PowerShell scripts?", options: [".ps1", ".bat", ".sh", ".py"], answer: ".ps1" },
        { q: "What cmdlet is used to retrieve services on a local machine in PowerShell?", options: ["Get-Service", "Show-Services", "Retrieve-Service", "service-list"], answer: "Get-Service" },
        { q: "How are PowerShell command outputs passed to subsequent commands?", options: ["As objects through a pipeline", "As plain text strings", "Via text files", "Using environmental variables"], answer: "As objects through a pipeline" }
    ],
    "ajax": [
        { q: "What does AJAX stand for?", options: ["Asynchronous JavaScript and XML", "Advanced JavaScript and XML", "Asynchronous JSON and XML", "All JavaScript and XML"], answer: "Asynchronous JavaScript and XML" },
        { q: "What is the primary purpose of AJAX in web development?", options: ["To update parts of a web page asynchronously without reloading the entire page", "To style web pages dynamically", "To connect to databases directly from the client", "To compile client-side code"], answer: "To update parts of a web page asynchronously without reloading the entire page" },
        { q: "Which modern API is commonly used in place of XMLHttpRequest for AJAX requests?", options: ["Fetch API", "DOM API", "WebSocket API", "Session API"], answer: "Fetch API" },
        { q: "What data format has largely replaced XML in modern AJAX communication?", options: ["JSON", "HTML", "YAML", "CSV"], answer: "JSON" },
        { q: "Which HTTP method is typically used to retrieve data using AJAX?", options: ["GET", "POST", "DELETE", "PUT"], answer: "GET" }
    ],
    "lamp stack": [
        { q: "What does LAMP stand for in LAMP Stack?", options: ["Linux, Apache, MySQL, PHP", "Linux, Angular, MongoDB, Python", "Lighttpd, Apache, MariaDB, Perl", "Linux, Apache, MongoDB, Python"], answer: "Linux, Apache, MySQL, PHP" },
        { q: "In the LAMP stack, which component acts as the web server?", options: ["Apache", "Linux", "MySQL", "PHP"], answer: "Apache" },
        { q: "What is the primary role of PHP in the LAMP stack?", options: ["Server-side programming and scripting", "Database management", "Frontend layout styling", "Operating system scripting"], answer: "Server-side programming and scripting" },
        { q: "Which component provides data storage in a LAMP stack?", options: ["MySQL", "Apache", "Linux", "PHP"], answer: "MySQL" },
        { q: "LAMP stack runs on which operating system by default?", options: ["Linux", "Windows", "macOS", "UNIX"], answer: "Linux" }
    ],
    "spring framework": [
        { q: "What is the Spring Framework?", options: ["An application framework and inversion of control container for the Java platform", "A frontend CSS framework", "A relational database utility", "A JavaScript bundler"], answer: "An application framework and inversion of control container for the Java platform" },
        { q: "What does Dependency Injection (DI) do in the Spring Framework?", options: ["Injects dependencies/objects at runtime rather than compile time", "Checks code quality", "Encrypts database connections", "Manages server deployments"], answer: "Injects dependencies/objects at runtime rather than compile time" },
        { q: "Which annotation is used to register a class as a Spring Bean?", options: ["@Component", "@BeanOnly", "@Inject", "@SpringClass"], answer: "@Component" },
        { q: "What is Spring Boot?", options: ["An extension of Spring that simplifies bootstrapping and development of new Spring apps", "A tool to compile Spring code", "A frontend UI template", "A database connector"], answer: "An extension of Spring that simplifies bootstrapping and development of new Spring apps" },
        { q: "Which annotation in Spring MVC is used to map web requests onto handler methods?", options: ["@RequestMapping", "@RouteMapping", "@WebEndpoint", "@URLMapping"], answer: "@RequestMapping" }
    ],
    "drupal": [
        { q: "What is Drupal?", options: ["An open-source Content Management System (CMS)", "A web server software", "A JavaScript library", "A database engine"], answer: "An open-source Content Management System (CMS)" },
        { q: "What programming language is Drupal written in?", options: ["PHP", "Python", "Ruby", "Java"], answer: "PHP" },
        { q: "In Drupal, what are plugins/modules used for?", options: ["To extend or customize Drupal's core functionality", "To compile the site code", "To configure the database connection only", "To style pages with CSS"], answer: "To extend or customize Drupal's core functionality" },
        { q: "What database is most commonly used with Drupal?", options: ["MySQL / MariaDB", "MongoDB", "Cassandra", "Redis"], answer: "MySQL / MariaDB" },
        { q: "What is the name of Drupal's templating engine (introduced in Drupal 8)?", options: ["Twig", "Smarty", "Blade", "Jinja"], answer: "Twig" }
    ],
    "data structures": [
        { q: "Which data structure works on a Last-In, First-Out (LIFO) basis?", options: ["Queue", "Stack", "Linked List", "Tree"], answer: "Stack" },
        { q: "What is the time complexity of searching for an element in a balanced Binary Search Tree (BST)?", options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"], answer: "O(log n)" },
        { q: "Which data structure uses key-value pairs for constant-time average search?", options: ["Hash Table", "Binary Tree", "Stack", "Queue"], answer: "Hash Table" },
        { q: "What is a major disadvantage of a singly linked list compared to an array?", options: ["No random access (sequential access only)", "Dynamic sizing", "Higher memory usage for elements", "Slower node insertions"], answer: "No random access (sequential access only)" },
        { q: "Which data structure is typically used to implement a Breadth-First Search (BFS) on a graph?", options: ["Stack", "Queue", "Priority Queue", "Heap"], answer: "Queue" }
    ],
    "algorithms": [
        { q: "What is the time complexity of the Bubble Sort algorithm in the worst case?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"], answer: "O(n^2)" },
        { q: "Which algorithmic strategy is used by Dijkstra's shortest path algorithm?", options: ["Greedy approach", "Dynamic programming", "Backtracking", "Divide and conquer"], answer: "Greedy approach" },
        { q: "What is the time complexity of Merge Sort?", options: ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"], answer: "O(n log n)" },
        { q: "What does 'memoization' do in dynamic programming algorithms?", options: ["Stores the results of expensive function calls to reuse them", "Translates code into machine instructions", "Allocates memory dynamically", "Reverses the direction of traversal"], answer: "Stores the results of expensive function calls to reuse them" },
        { q: "Which algorithm searches a sorted array by repeatedly dividing the search interval in half?", options: ["Linear Search", "Binary Search", "Depth-First Search", "Breadth-First Search"], answer: "Binary Search" }
    ],
    "caching": [
        { q: "What is caching primarily used for?", options: ["Reducing data access latency and improving performance", "Encrypting database tables", "Running background computations", "Styling user interfaces"], answer: "Reducing data access latency and improving performance" },
        { q: "What is a 'cache miss'?", options: ["When requested data is not found in the cache and must be fetched from the source", "When cache storage is full", "An error in cache database connection", "When the cache is cleared manually"], answer: "When requested data is not found in the cache and must be fetched from the source" },
        { q: "Which cache eviction policy removes the least recently accessed items first?", options: ["FIFO (First In First Out)", "LRU (Least Recently Used)", "LFU (Least Frequently Used)", "Random Eviction"], answer: "LRU (Least Recently Used)" },
        { q: "Where is L1, L2, and L3 cache typically located?", options: ["On the CPU", "On the hard disk", "In RAM", "In the cloud"], answer: "On the CPU" },
        { q: "What is a write-through cache strategy?", options: ["Data is written to the cache and the backing store simultaneously", "Data is written to the cache only and periodically synced to disk", "Data bypasses the cache entirely during writes", "Data is only written when cache is full"], answer: "Data is written to the cache and the backing store simultaneously" }
    ],
    "paging": [
        { q: "In operating systems, what is paging?", options: ["A memory management scheme that eliminates the need for contiguous physical memory allocation", "A CPU scheduling technique", "A database indexing method", "A print formatting protocol"], answer: "A memory management scheme that eliminates the need for contiguous physical memory allocation" },
        { q: "What is a 'page fault'?", options: ["An interrupt that occurs when a program accesses a page not currently mapped in physical memory", "A syntax error in a paging script", "A hardware error on a storage drive", "A failure in network page loading"], answer: "An interrupt that occurs when a program accesses a page not currently mapped in physical memory" },
        { q: "The memory unit that translates virtual addresses to physical addresses is called:", options: ["Memory Management Unit (MMU)", "Central Processing Unit (CPU)", "Arithmetic Logic Unit (ALU)", "Input Output Controller"], answer: "Memory Management Unit (MMU)" },
        { q: "What are physical memory blocks called in paging?", options: ["Pages", "Frames", "Segments", "Sectors"], answer: "Frames" },
        { q: "What is the purpose of the Translation Lookaside Buffer (TLB)?", options: ["To cache virtual-to-physical address translations for faster lookup", "To hold page tables on disk", "To schedule threads", "To backup virtual memory"], answer: "To cache virtual-to-physical address translations for faster lookup" }
    ],
    "cpu scheduling": [
        { q: "What is the main goal of CPU scheduling in a multi-programmed operating system?", options: ["To maximize CPU utilization and throughput", "To allocate network bandwidth", "To manage disk storage space", "To compile software programs"], answer: "To maximize CPU utilization and throughput" },
        { q: "Which CPU scheduling algorithm runs processes in the order they arrive?", options: ["First-Come, First-Served (FCFS)", "Round Robin", "Shortest Job First (SJF)", "Priority Scheduling"], answer: "First-Come, First-Served (FCFS)" },
        { q: "What is 'preemption' in CPU scheduling?", options: ["The ability to temporarily interrupt a running process to run another process", "The automatic termination of a failed process", "The allocation of memory to a new process", "The loading of a process from disk"], answer: "The ability to temporarily interrupt a running process to run another process" },
        { q: "Which scheduling algorithm is specifically designed for time-sharing systems and uses time slices?", options: ["Round Robin", "First-Come First-Served", "Shortest Job First", "Priority-based"], answer: "Round Robin" },
        { q: "What is 'starvation' in CPU scheduling?", options: ["A low-priority process is delayed indefinitely because high-priority processes keep arriving", "A process consumes all CPU power", "The system runs out of physical memory", "The CPU enters an idle state due to no jobs"], answer: "A low-priority process is delayed indefinitely because high-priority processes keep arriving" }
    ],
    "virtual memory": [
        { q: "What is virtual memory?", options: ["A technique that allows execution of processes that are not completely in physical memory", "Memory installed on a graphics card", "RAM connected via a USB drive", "Memory stored on a network server"], answer: "A technique that allows execution of processes that are not completely in physical memory" },
        { q: "What is the main benefit of virtual memory?", options: ["Programs can be larger than physical memory", "Computers compile code faster", "It eliminates the need for a CPU", "It secures internet connections"], answer: "Programs can be larger than physical memory" },
        { q: "In virtual memory, what is 'thrashing'?", options: ["A state where the system spends more time paging/swapping than executing instructions", "An error during virtual disk formatting", "A security scan of virtual memory", "The clearing of virtual memory caches"], answer: "A state where the system spends more time paging/swapping than executing instructions" },
        { q: "What is a page table?", options: ["A data structure that maps virtual pages to physical frames", "A list of files on disk", "A database table of user profiles", "A thread configuration file"], answer: "A data structure that maps virtual pages to physical frames" },
        { q: "What is swapping?", options: ["Moving an entire process between physical memory and backing store (disk)", "Changing CPU registers", "Passing data between two threads", "Converting code from C to Java"], answer: "Moving an entire process between physical memory and backing store (disk)" }
    ],
    "threads": [
        { q: "What is a thread in operating systems?", options: ["The smallest unit of execution within a process", "A physical cable in a network", "A process that does not use RAM", "A database record"], answer: "The smallest unit of execution within a process" },
        { q: "What do threads in the same process share?", options: ["Address space, code, and data", "CPU registers and stack only", "Process ID only", "Nothing, they are completely isolated"], answer: "Address space, code, and data" },
        { q: "What is a race condition?", options: ["Two or more threads access shared data and try to change it at the same time", "A thread runs faster than the CPU clock", "The system competes for network resources", "A thread completes execution before its process starts"], answer: "Two or more threads access shared data and try to change it at the same time" },
        { q: "Which of the following is used to synchronize access to shared resources and prevent race conditions?", options: ["Mutex / Semaphore", "Pointer / Reference", "Stack / Queue", "Process ID"], answer: "Mutex / Semaphore" },
        { q: "What is a deadlock?", options: ["A state where a set of threads are blocked because each is holding a resource and waiting for another resource", "A program syntax error that stops compilation", "A thread crash that terminates the operating system", "A network connection drop during file transfer"], answer: "A state where a set of threads are blocked because each is holding a resource and waiting for another resource" }
    ],
    "systems architecture": [
        { q: "What is Systems Architecture?", options: ["The conceptual design that defines the structure and behavior of a system", "The design of web UI layouts with CSS", "The database normalization process", "The network cabling design only"], answer: "The conceptual design that defines the structure and behavior of a system" },
        { q: "Which architectural pattern separates an application into Model, View, and Controller?", options: ["MVC Pattern", "Microservices Pattern", "Client-Server Pattern", "Event-Driven Pattern"], answer: "MVC Pattern" },
        { q: "What is a Monolithic Architecture?", options: ["An application where all components are combined into a single service", "An architecture using micro-services", "A cloud-only server deployment", "A database with a single table"], answer: "An application where all components are combined into a single service" },
        { q: "What does horizontal scaling mean in systems architecture?", options: ["Adding more machines to your pool of resources", "Adding more power (CPU/RAM) to an existing machine", "Optimizing code syntax for speed", "Converting database tables to flat files"], answer: "Adding more machines to your pool of resources" },
        { q: "What is the primary purpose of a Load Balancer in systems architecture?", options: ["To distribute network traffic across multiple servers", "To back up database records", "To compile frontend code", "To optimize database queries"], answer: "To distribute network traffic across multiple servers" }
    ],
    "autocad": [
        { q: "What is the primary purpose of Autodesk AutoCAD?", options: ["2D and 3D computer-aided design and drafting", "Video editing", "Web page development", "Database management"], answer: "2D and 3D computer-aided design and drafting" },
        { q: "Which file format is the native format for AutoCAD drawings?", options: [".dwg", ".pdf", ".txt", ".xlsx"], answer: ".dwg" },
        { q: "What does the 'ORTHO' mode do in AutoCAD?", options: ["Restricts cursor movement to horizontal and vertical directions", "Enables 3D rendering", "Applies automatic dimensions", "Clears the screen"], answer: "Restricts cursor movement to horizontal and vertical directions" },
        { q: "In AutoCAD, what is a 'block'?", options: ["A reusable group of objects combined into a single named object", "A drawing error", "A grid spacing unit", "A security setting"], answer: "A reusable group of objects combined into a single named object" },
        { q: "Which command is used to duplicate objects in a circular or rectangular pattern in AutoCAD?", options: ["ARRAY", "COPY", "MIRROR", "OFFSET"], answer: "ARRAY" }
    ],
    "sap2000": [
        { q: "What is SAP2000 primarily used for?", options: ["Structural analysis and design of civil systems", "Enterprise Resource Planning (ERP)", "Web app development", "Machine learning"], answer: "Structural analysis and design of civil systems" },
        { q: "SAP2000 is developed by which company?", options: ["Computers and Structures, Inc. (CSI)", "Autodesk", "Microsoft", "Oracle"], answer: "Computers and Structures, Inc. (CSI)" },
        { q: "In SAP2000, what is a 'link element' used to model?", options: ["Special structural behaviors like dampers, isolators, or gaps", "Web hyperlinks", "Database foreign keys", "Mesh connections only"], answer: "Special structural behaviors like dampers, isolators, or gaps" },
        { q: "What type of analysis can be performed in SAP2000 to simulate earthquake loading?", options: ["Response Spectrum and Time History analysis", "Linear regression analysis", "Network packet analysis", "Database load testing"], answer: "Response Spectrum and Time History analysis" },
        { q: "In SAP2000, what does assigning a 'diaphragm' to a joint pattern model?", options: ["Rigid or semi-rigid slab behavior for lateral force distribution", "A database partition", "A visualization filter", "A support constraint"], answer: "Rigid or semi-rigid slab behavior for lateral force distribution" }
    ],
    "excel": [
        { q: "What is the default file extension for an Excel workbook in modern versions?", options: [".xlsx", ".xls", ".csv", ".docx"], answer: ".xlsx" },
        { q: "Which function is used to search for a value in the first column of a table and return a value in the same row?", options: ["VLOOKUP", "HLOOKUP", "SEARCH", "FIND"], answer: "VLOOKUP" },
        { q: "What is a Pivot Table in Excel?", options: ["A tool to summarize, analyze, and present large amounts of data dynamically", "A table used to draw circles", "A database connection string", "A type of chart"], answer: "A tool to summarize, analyze, and present large amounts of data dynamically" },
        { q: "How do you start a formula in an Excel cell?", options: ["With an equals sign (=)", "With a plus sign (+)", "With a slash (/)", "By typing FORMULA"], answer: "With an equals sign (=)" },
        { q: "What does the error '#DIV/0!' mean in Excel?", options: ["A formula is trying to divide by zero or an empty cell", "A text value is entered incorrectly", "A referenced cell is deleted", "The column is not wide enough"], answer: "A formula is trying to divide by zero or an empty cell" }
    ],
    "leadership": [
        { q: "What is a core characteristic of transformational leadership?", options: ["Inspiring and motivating teams to achieve shared vision and growth", "Focusing strictly on transactional rewards and punishments", "Avoiding decision making", "Micro-managing daily activities"], answer: "Inspiring and motivating teams to achieve shared vision and growth" },
        { q: "How does a leader foster psychological safety in a team?", options: ["By encouraging open communication and respecting mistakes as learning opportunities", "By penalizing failures immediately", "By assigning tasks without input", "By working in isolation"], answer: "By encouraging open communication and respecting mistakes as learning opportunities" },
        { q: "What is servant leadership?", options: ["A leadership style focused on serving the needs of the team first to help them perform", "A system where team members serve the leader", "A delegative leadership style with no control", "An autocratic style of management"], answer: "A leadership style focused on serving the needs of the team first to help them perform" },
        { q: "What is the purpose of delegation in leadership?", options: ["To distribute tasks to team members to empower them and optimize resources", "To avoid doing any work", "To test if team members fail", "To reduce the team size"], answer: "To distribute tasks to team members to empower them and optimize resources" },
        { q: "Which conflict resolution strategy involves finding a win-win solution where both parties' needs are met?", options: ["Collaborating", "Avoiding", "Competing", "Accommodating"], answer: "Collaborating" }
    ]
};

const getQuestionsForSkill = (skill) => {
    let s = skill.toLowerCase().trim();
    if (s === "c programming") s = "c";
    if (s === "java programming") s = "java";
    if (s === "djikstra's algorithm") s = "dijkstra's algorithm";
    if (s === "apache hadoop") s = "hadoop";
    if (s === "apache maven") s = "maven";
    if (s === "microsoft powershell") s = "powershell";
    
    if (quizBank[s]) return quizBank[s];
    // Generic fallback (should rarely be triggered now)
    return [
        { q: `What is the primary use case of ${skill}?`, options: ["Data storage", "System Design/Architecture", "Depends on context", "Network routing"], answer: "Depends on context" },
        { q: `When would you NOT use ${skill}?`, options: ["When it's too complex for the task", "Never, always use it", "When the team knows it", "When performance is high"], answer: "When it's too complex for the task" },
        { q: `What is the most common challenge when working with ${skill}?`, options: ["Configuration issues", "It's too easy", "No documentation", "It costs too much"], answer: "Configuration issues" },
        { q: `Which of the following is a best practice for ${skill}?`, options: ["Keep it modular and documented", "Write everything in one file", "Ignore error handling", "Never test it"], answer: "Keep it modular and documented" },
        { q: `How does ${skill} generally integrate with other tools in a standard tech stack?`, options: ["It operates completely in isolation", "Via standard APIs, drivers, or protocols", "Only through manual data entry", "It doesn't integrate"], answer: "Via standard APIs, drivers, or protocols" }
    ];
};

function QuizApp() {
    const [darkMode, setDarkMode] = useState(true);
    const [profile, setProfile] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [quizAnswers, setQuizAnswers] = useState({});
    const [quizResult, setQuizResult] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (darkMode) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
    }, [darkMode]);

    useEffect(() => {
        const storedProfile = localStorage.getItem('profile');
        const storedAnalysis = localStorage.getItem('analysis');
        if (storedProfile && storedAnalysis) {
            setProfile(JSON.parse(storedProfile));
            setAnalysis(JSON.parse(storedAnalysis));
        } else {
            setError("No profile or analysis found. Please go back to the dashboard and perform an analysis first.");
        }
    }, []);

    const submitQuiz = () => {
        let totalScore = 0;
        let totalQuestions = 0;
        const skillsToAssess = profile.skills || [];
        const skillBreakdown = {};
        skillsToAssess.forEach(skill => {
            const questions = getQuestionsForSkill(skill);
            let skillScore = 0;
            questions.forEach((q, idx) => {
                totalQuestions += 1;
                if (quizAnswers[`${skill}-${idx}`] === q.answer) {
                    totalScore += 1;
                    skillScore += 1;
                }
            });
            const pct = Math.round((skillScore / questions.length) * 100);
            skillBreakdown[skill] = {
                score: skillScore,
                total: questions.length,
                percentage: pct,
                level: skillScore >= 4 ? 'Expert' : skillScore >= 2 ? 'Intermediate' : 'Beginner'
            };
        });
        const newResult = {
            score: totalScore,
            total: totalQuestions,
            percentage: totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0,
            skillBreakdown
        };
        setQuizResult(newResult);
        localStorage.setItem('quizResult', JSON.stringify(newResult));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="glass-panel p-8 rounded-2xl text-center max-w-lg">
                    <i className="fa-solid fa-triangle-exclamation text-4xl text-amber-500 mb-4"></i>
                    <h2 className="text-xl font-bold mb-4">Cannot Load Assessment</h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-6">{error}</p>
                    <a href="index.html?from=quiz" className="bg-primary hover:bg-indigo-500 text-white px-6 py-2 rounded-xl font-medium shadow-lg shadow-primary/30 transition-all">
                        Back to Dashboard
                    </a>
                </div>
            </div>
        );
    }

    if (!profile || !analysis) {
        return <div className="min-h-screen flex items-center justify-center text-lg font-medium">Loading...</div>;
    }

    const skillsToAssess = profile.skills || [];
    const totalQuestionsCount = skillsToAssess.reduce((sum, skill) => sum + getQuestionsForSkill(skill).length, 0);

    return (
        <div className="min-h-screen pb-12">
            {/* Navbar */}
            <nav className="glass-panel sticky top-0 z-50 border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <a href="index.html?from=quiz" className="flex items-center gap-2 cursor-pointer">
                            <i className="text-primary w-8 h-8 fa-solid fa-brain"></i>
                            <span className="font-bold text-xl text-gradient tracking-tight">Skill Gap Analyser</span>
                        </a>
                        <div className="flex items-center gap-4">
                            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
                                <i className={`fa-solid ${darkMode ? "fa-sun" : "fa-moon"} text-xl text-slate-600 dark:text-slate-300`}></i>
                            </button>
                            <img src="https://ui-avatars.com/api/?name=User&background=4f46e5&color=fff" className="w-9 h-9 rounded-full border-2 border-primary/50" alt="Avatar" />
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-8">
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="text-3xl font-bold flex items-center gap-3">
                            <i className="text-primary w-8 h-8 fa-solid fa-clipboard-check"></i>
                            Skill Assessment
                        </h2>
                        {!quizResult && (
                            <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                                {skillsToAssess.length} skill{skillsToAssess.length !== 1 ? 's' : ''} &bull; {totalQuestionsCount} questions total
                            </p>
                        )}
                    </div>
                    <a href="index.html?from=quiz" className="px-4 py-2 rounded-lg bg-slate-200 dark:bg-slate-800 text-sm font-medium hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors">
                        &larr; Back to Dashboard
                    </a>
                </div>

                {/* Quiz Performance Result */}
                {quizResult && (
                    <div className="slide-up space-y-6">
                        {/* Overall Score Card */}
                        <div className="glass-panel p-8 rounded-2xl text-center border-2 border-primary">
                            <i className="fa-solid fa-trophy text-5xl text-amber-400 mb-4"></i>
                            <h3 className="text-2xl font-bold text-primary mb-2">Overall Quiz Performance</h3>
                            <div className="text-6xl font-bold text-slate-800 dark:text-white mb-2">
                                {quizResult.score} <span className="text-3xl text-slate-400">/ {quizResult.total}</span>
                            </div>
                            <div className="text-2xl font-medium text-secondary mb-4">{quizResult.percentage}% Correct</div>
                            <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-4 mb-4">
                                <div
                                    className="bg-gradient-to-r from-primary to-secondary h-4 rounded-full transition-all duration-1000"
                                    style={{ width: `${quizResult.percentage}%` }}
                                ></div>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">
                                {quizResult.percentage >= 80 ? '🎉 Excellent! You have strong proficiency.' : quizResult.percentage >= 50 ? '👍 Good effort! Keep practicing.' : '📚 Keep learning — you\'ll get there!'}
                            </p>
                        </div>

                        {/* Per-Skill Breakdown */}
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            <i className="text-primary fa-solid fa-chart-bar"></i>
                            Score Breakdown by Skill
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {Object.entries(quizResult.skillBreakdown || {}).map(([skill, data]) => {
                                const levelColor = data.level === 'Expert' ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30' : data.level === 'Intermediate' ? 'text-amber-500 bg-amber-500/10 border-amber-500/30' : 'text-rose-500 bg-rose-500/10 border-rose-500/30';
                                const barColor = data.level === 'Expert' ? 'bg-emerald-500' : data.level === 'Intermediate' ? 'bg-amber-500' : 'bg-rose-500';
                                const skillName = skill.charAt(0).toUpperCase() + skill.slice(1);
                                return (
                                    <div key={skill} className="glass-panel p-5 rounded-2xl border border-slate-200 dark:border-slate-700">
                                        <div className="flex items-center justify-between mb-3">
                                            <h4 className="font-bold text-slate-800 dark:text-white text-base">{skillName} : {data.score}/{data.total}</h4>
                                            <span className={`text-xs font-bold px-2 py-1 rounded-lg border ${levelColor}`}>{data.level}</span>
                                        </div>
                                        <div className="flex items-end gap-2 mb-2">
                                            <span className="text-3xl font-bold text-slate-800 dark:text-white">{data.score}</span>
                                            <span className="text-slate-400 text-lg mb-0.5">/ {data.total}</span>
                                            <span className="ml-auto text-lg font-semibold text-slate-600 dark:text-slate-300">{data.percentage}%</span>
                                        </div>
                                        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
                                            <div
                                                className={`${barColor} h-2.5 rounded-full transition-all duration-1000`}
                                                style={{ width: `${data.percentage}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Formatted Results Summary */}
                        <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/30">
                            <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
                                <i className="fa-solid fa-copy text-primary"></i>
                                Formatted Score Summary
                            </h4>
                            <textarea
                                readOnly
                                className="w-full h-32 p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl font-mono text-sm focus:ring-0 focus:outline-none"
                                value={Object.entries(quizResult.skillBreakdown || {}).map(([skill, data]) => {
                                    const skillName = skill.charAt(0).toUpperCase() + skill.slice(1);
                                    return `${skillName} : ${data.score}/${data.total}`;
                                }).join('\n')}
                            />
                            <button
                                onClick={() => {
                                    const text = Object.entries(quizResult.skillBreakdown || {}).map(([skill, data]) => {
                                        const skillName = skill.charAt(0).toUpperCase() + skill.slice(1);
                                        return `${skillName} : ${data.score}/${data.total}`;
                                    }).join('\n');
                                    navigator.clipboard.writeText(text);
                                    alert("Copied to clipboard!");
                                }}
                                className="mt-3 bg-primary hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                            >
                                Copy to Clipboard
                            </button>
                        </div>

                        {/* Return Button */}
                        <div className="flex justify-center pb-4">
                            <a href="index.html?from=quiz" className="inline-block bg-primary hover:bg-indigo-500 text-white px-10 py-3 rounded-xl font-medium shadow-lg shadow-primary/30 transition-all text-lg">
                                <i className="fa-solid fa-arrow-left mr-2"></i>Return to Dashboard
                            </a>
                        </div>
                    </div>
                )}

                {/* Quiz Questions */}
                {!quizResult && (
                    <div className="slide-up space-y-8">
                        {skillsToAssess.length === 0 ? (
                            <div className="glass-panel p-8 rounded-2xl text-center">
                                <p className="text-slate-500">No verified skills found to assess.</p>
                            </div>
                        ) : (
                            skillsToAssess.map((skill, skillIdx) => {
                                const questions = getQuestionsForSkill(skill);
                                return (
                                    <div key={skill} className="glass-panel p-6 rounded-2xl">
                                        <div className="flex items-center gap-3 mb-5">
                                            <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">{skillIdx + 1}</span>
                                            <h4 className="text-xl font-bold text-primary">{skill.toUpperCase()}</h4>
                                            <span className="ml-auto text-xs text-slate-400">{questions.length} questions</span>
                                        </div>
                                        <div className="space-y-5">
                                            {questions.map((q, idx) => (
                                                <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                                                    <p className="font-medium text-slate-800 dark:text-slate-200 mb-3">Q{idx + 1}. {q.q}</p>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                        {q.options.map(opt => (
                                                            <label key={opt} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${quizAnswers[`${skill}-${idx}`] === opt ? 'bg-primary/10 border-primary text-primary font-medium' : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-600 hover:border-primary/50'}`}>
                                                                <input
                                                                    type="radio"
                                                                    name={`quiz-${skill}-${idx}`}
                                                                    value={opt}
                                                                    checked={quizAnswers[`${skill}-${idx}`] === opt}
                                                                    onChange={(e) => setQuizAnswers({ ...quizAnswers, [`${skill}-${idx}`]: e.target.value })}
                                                                    className="w-4 h-4 text-primary"
                                                                />
                                                                <span className="text-sm">{opt}</span>
                                                            </label>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })
                        )}

                        {skillsToAssess.length > 0 && (
                            <div className="flex justify-end pb-4">
                                <button onClick={submitQuiz} className="bg-primary hover:bg-indigo-500 text-white px-10 py-3 rounded-xl font-medium shadow-lg shadow-primary/30 transition-all flex items-center gap-2 text-lg">
                                    <i className="fa-solid fa-check-double"></i> Submit Quiz
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<QuizApp />);
