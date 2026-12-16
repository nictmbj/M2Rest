window.TOPICS = window.TOPICS || {};

window.TOPICS[1] = {
  id: 1,
  title: "1. Web Publishing and Browsing",
  subtitle: "Simple English Study Notes & 50 MCQ Practice Test (NIELIT O Level)",
  notes: [
    {
      heading: "1.1 Overview of Web Publishing",
      body: "Web publishing means creating web pages and putting them on the Internet so anyone can read them.",
      points: [
        "It includes writing text, adding images, designing the page, and uploading files to a web server.",
        "Examples: personal blogs, school websites, news portals, and online shopping sites."
      ]
    },
    {
      heading: "1.2 SGML (Standard Generalized Markup Language)",
      body: "SGML is a standard language used to define markup languages. It tells how a document's structure should be organized.",
      points: [
        "HTML (used for web pages) and XML (used for data) were both created from SGML.",
        "SGML uses tags inside angle brackets like <title> to mark parts of a document."
      ]
    },
    {
      heading: "1.3 Web Hosting Basics",
      body: "Web hosting is a service that stores your website files on a special computer called a Web Server, which stays connected to the Internet 24/7.",
      points: [
        "Shared Hosting: Many websites share one server (low cost, good for beginners).",
        "VPS / Dedicated Hosting: More power and control for large websites.",
        "Domain Name: The human-friendly address of a website (e.g., www.example.com)."
      ]
    },
    {
      heading: "1.4 Document Interchange Standards",
      body: "Document interchange standards allow files created on one computer or software to be opened and read properly on another.",
      points: [
        "Common standards: HTML, XML, PDF (Portable Document Format), and RTF.",
        "They ensure formatting, fonts, and layout stay consistent across different devices."
      ]
    },
    {
      heading: "1.5 Components of Web Publishing",
      body: "To publish a website, you need four main components:",
      points: [
        "1. Web Authoring / Editing Tool (e.g., Notepad++, Sublime Text, Dreamweaver) to write HTML/CSS.",
        "2. Web Server / Hosting Space to store the website files.",
        "3. Domain Name so users can find the site easily.",
        "4. FTP (File Transfer Protocol) Client (e.g., FileZilla) to upload files from your PC to the server."
      ]
    },
    {
      heading: "1.6 Document Management",
      body: "Document management is the process of organizing, storing, updating, and tracking website files and documents.",
      points: [
        "Keeps files in clean folders (e.g., images/, css/, pages/).",
        "Tracks versions so old work is not lost when pages are updated."
      ]
    },
    {
      heading: "1.7 Web Page Design Considerations and Principles",
      body: "A good web page should be easy to read, fast to load, and simple to use.",
      points: [
        "Simplicity & Clarity: Avoid clutter; use clear headings and short paragraphs.",
        "Navigation: Menus should be easy to find on every page.",
        "Consistency: Use the same colors, fonts, and layout across the site.",
        "Responsiveness: The page should look good on both computers and mobile phones."
      ]
    },
    {
      heading: "1.8 Search Engines and Meta Search Engines",
      body: "Search engines help users find information on the World Wide Web.",
      points: [
        "Search Engine (e.g., Google, Bing): Uses automated programs called crawlers/spiders to index web pages and show results.",
        "Meta Search Engine (e.g., Dogpile, DuckDuckGo/Startpage style aggregators): Sends your search query to several search engines at once and combines the results."
      ]
    },
    {
      heading: "1.9 WWW, Browser, and HTTP",
      body: "These three work together whenever you visit a website:",
      points: [
        "WWW (World Wide Web): A collection of interlinked web pages on the Internet, invented by Tim Berners-Lee.",
        "Web Browser (e.g., Chrome, Firefox, Edge): Software used to open and view web pages.",
        "HTTP (HyperText Transfer Protocol): The rule/protocol used by browsers and servers to send and receive web pages. HTTPS is the secure version."
      ]
    },
    {
      heading: "1.10 Publishing Tools",
      body: "Publishing tools help you create and upload websites easily.",
      points: [
        "Code Editors: Notepad++, VS Code, Sublime Text.",
        "WYSIWYG Editors: Adobe Dreamweaver, Google Web Designer.",
        "CMS (Content Management Systems): WordPress, Joomla, Wix (no coding needed)."
      ]
    }
  ],
  mcqs: [
    { q: "What does WWW stand for?", options: ["World Wide Web", "World Web Window", "Wide World Web", "Web World Wide"], answer: 0 },
    { q: "Who invented the World Wide Web (WWW)?", options: ["Bill Gates", "Tim Berners-Lee", "Steve Jobs", "Charles Babbage"], answer: 1 },
    { q: "What does HTTP stand for?", options: ["HyperText Transfer Protocol", "High Text Transfer Protocol", "HyperText Transmission Program", "Hyperlink Text Transport Process"], answer: 0 },
    { q: "Which protocol is used for secure communication on the web?", options: ["FTP", "HTTP", "HTTPS", "SMTP"], answer: 2 },
    { q: "What does SGML stand for?", options: ["Simple Generalized Markup Language", "Standard Generalized Markup Language", "Structured General Markup Language", "System Generalized Markup Language"], answer: 1 },
    { q: "HTML is derived from which markup language?", options: ["CSS", "SGML", "SQL", "PHP"], answer: 1 },
    { q: "Which software is used to view web pages?", options: ["Web Server", "Web Browser", "Compiler", "Spreadsheet"], answer: 1 },
    { q: "Which of the following is NOT a web browser?", options: ["Google Chrome", "Mozilla Firefox", "Microsoft Edge", "Adobe Photoshop"], answer: 3 },
    { q: "What is web hosting?", options: ["Designing a logo", "Storing website files on a server connected to the Internet", "Writing an email", "Scanning a document"], answer: 1 },
    { q: "Which protocol is commonly used to upload website files to a web server?", options: ["FTP", "POP3", "DNS", "ARP"], answer: 0 },
    { q: "What is a Domain Name?", options: ["A type of virus", "The human-readable address of a website", "A photo editing tool", "A programming loop"], answer: 1 },
    { q: "Which of the following is a search engine?", options: ["Google", "Notepad++", "Windows 11", "VLC Player"], answer: 0 },
    { q: "What does a Meta Search Engine do?", options: ["Creates web pages", "Sends queries to multiple search engines and combines results", "Hosts websites", "Edits photos"], answer: 1 },
    { q: "Which program does a search engine use to collect information from web pages?", options: ["Crawler / Spider", "Compiler", "Debugger", "Assembler"], answer: 0 },
    { q: "Which of the following is a Document Interchange Standard?", options: ["PDF", "MP3", "AVI", "EXE"], answer: 0 },
    { q: "What does PDF stand for?", options: ["Portable Document Format", "Public Data File", "Personal Document Folder", "Printed Data Format"], answer: 0 },
    { q: "In web publishing, what is a CMS?", options: ["Central Memory System", "Content Management System", "Computer Management Software", "Code Making System"], answer: 1 },
    { q: "Which of the following is a popular CMS for web publishing?", options: ["WordPress", "MS Paint", "WinRAR", "Calculator"], answer: 0 },
    { q: "What does WYSIWYG stand for?", options: ["What You See Is What You Get", "Where You Send Is What You Get", "What You Save Is What You Give", "When You See Is What You Go"], answer: 0 },
    { q: "Which type of web hosting is cheapest and shares one server among many websites?", options: ["Dedicated Hosting", "Shared Hosting", "Cloud Cluster", "Mainframe Hosting"], answer: 1 },
    { q: "Good web page design should always focus on:", options: ["Simplicity and easy navigation", "Adding as many blinking ads as possible", "Using 20 different fonts on one page", "Hiding the menu"], answer: 0 },
    { q: "What does 'Responsive Web Design' mean?", options: ["The site only works on desktop PCs", "The site adapts to desktop, tablet, and mobile screens", "The site has no images", "The site plays loud music"], answer: 1 },
    { q: "Which of the following is a component of web publishing?", options: ["Web Server", "Joystick", "Printer", "Scanner"], answer: 0 },
    { q: "What is the main purpose of Document Management in web publishing?", options: ["Organizing, storing, and tracking versions of files", "Deleting all files", "Increasing CPU temperature", "Playing games"], answer: 0 },
    { q: "Which tag is commonly used in HTML/SGML to give a page its title?", options: ["<title>", "<image>", "<sound>", "<print>"], answer: 0 },
    { q: "Which of the following is an example of a Meta Search Engine?", options: ["Dogpile", "Notepad", "Excel", "Photoshop"], answer: 0 },
    { q: "What is the default port number for HTTP?", options: ["21", "25", "80", "443"], answer: 2 },
    { q: "What is the default port number for HTTPS?", options: ["80", "443", "21", "110"], answer: 1 },
    { q: "Which of these is a free FTP client used to upload files to a web server?", options: ["FileZilla", "MS Word", "PowerPoint", "Audacity"], answer: 0 },
    { q: "What is the first page of a website usually called?", options: ["End Page", "Home Page", "Back Page", "Cover Sheet"], answer: 1 },
    { q: "Which language is used to structure content on the Web?", options: ["HTML", "C++", "Java", "Python"], answer: 0 },
    { q: "Which language is used to style and design web pages (colors, fonts, layout)?", options: ["CSS", "SQL", "FTP", "HTTP"], answer: 0 },
    { q: "What does URL stand for?", options: ["Uniform Resource Locator", "Universal Reference Link", "Unified Resource List", "User Retrieval Link"], answer: 0 },
    { q: "Which part of 'https://www.nict.edu/index.html' is the protocol?", options: ["www.nict.edu", "index.html", "https", "edu"], answer: 2 },
    { q: "Which of the following is a web browser developed by Microsoft?", options: ["Edge", "Safari", "Chrome", "Opera"], answer: 0 },
    { q: "Which web browser is developed by Apple?", options: ["Firefox", "Safari", "Edge", "Brave"], answer: 1 },
    { q: "What is a hyperlink?", options: ["A clickable link that takes you to another page or resource", "A type of computer virus", "A hardware cable", "A keyboard shortcut"], answer: 0 },
    { q: "Why should we keep images optimized (small file size) on a web page?", options: ["So the web page loads faster", "So the image disappears", "So the server crashes", "So text becomes invisible"], answer: 0 },
    { q: "Which of the following is an example of a static web page extension?", options: [".html", ".mp4", ".exe", ".zip"], answer: 0 },
    { q: "What does DNS stand for?", options: ["Domain Name System", "Data Network Service", "Digital Name Server", "Dynamic Node System"], answer: 0 },
    { q: "What is the job of DNS?", options: ["Converts domain names into IP addresses", "Edits photos", "Compiles C programs", "Prints documents"], answer: 0 },
    { q: "Which of the following is a valid domain extension for educational institutions?", options: [".edu", ".mp3", ".jpg", ".txt"], answer: 0 },
    { q: "In web design, 'Consistency' means:", options: ["Using similar layout, colors, and fonts across all pages", "Changing colors randomly on every page", "Removing all headings", "Using only capital letters"], answer: 0 },
    { q: "Which tool is best for beginners to publish a website without writing code?", options: ["WordPress / Wix", "Assembly Language", "Command Prompt", "BIOS"], answer: 0 },
    { q: "What is 'Bandwidth' in web hosting?", options: ["Amount of data that can be transferred between server and users", "Size of the monitor", "Speed of the mouse", "Number of keys on keyboard"], answer: 0 },
    { q: "Which of these is NOT a search engine?", options: ["Bing", "Yahoo", "Google", "WinZip"], answer: 3 },
    { q: "XML stands for:", options: ["eXtensible Markup Language", "eXtra Modern Language", "eXample Markup List", "eXtended Media Language"], answer: 0 },
    { q: "Which of the following helps users navigate a website easily?", options: ["Navigation Bar / Menu", "Hidden Text", "Broken Links", "Pop-up Errors"], answer: 0 },
    { q: "What happens when you click a broken link on a website?", options: ["404 Page Not Found error", "The computer shuts down", "A new monitor turns on", "The file automatically prints"], answer: 0 },
    { q: "Web publishing is complete only when:", options: ["Files are uploaded to a web server and accessible via a URL", "Files are saved only on your desktop", "You write notes in a notebook", "You turn off the Internet"], answer: 0 }
  ]
};
