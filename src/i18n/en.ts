export const en = {
  nav: {
    home: "Home",
    certificates: "Certificates",
    projects: "Projects",
    allProjects: "View All Projects",
  },
  repo: {
    viewOnGithub: "View on GitHub",
    star: "Star",
    stars: "Stars",
    fork: "Fork",
    forks: "Forks",
  },
  home: {
    greeting: "Hi, I'm Asil Poyraz Şahin",
    bio: [
      "I am a {age} years old Computer Engineering student at Istanbul Kültür University. Currently, I'm working on projects in Full Stack Development, Game Development, and Deep Learning.",
      "For my own game projects, I prefer the <strong>Godot Game Engine</strong>. My technical interests range from crafting backend APIs in <strong>Go and Node.js</strong>, to exploring low-level systems by building hardware emulators, and training machine learning models.",
    ],
    graph: "My Github Contribution Graph",
    techStack: "Tech Stack",
  },
  certificates: {
    pageTitle: "Certificates",
    heading: "Certificates",
    subtitle:
      "A collection of my educational programs, hackathons, and professional certifications.",
    items: [
      {
        name: "Automotive Summer Camp 2026",
        issuer: "Automotive Manufacturers Association",
        date: "July 2026",
        description:
          "Completed an intensive 4-day engineering educational program focusing on modern automotive technologies, manufacturing processes, and industry practices.",
        color: "from-blue-400 to-sky-300",
        image:
          "/portfolio/certificates/otomotiv-yaz-kampi-basari-sertifikasi.jpg",
      },
      {
        name: "Deep Learning Algorithms with Keras",
        issuer: "BTK Akademi",
        date: "January 2025",
        description:
          "Covered deep learning architectures from ANNs, CNNs, and LSTMs to advanced GANs, Reinforcement Learning, and Transformers. Focused on end-to-end model training, evaluation, and solving real-world problems using Keras.",
        color: "from-blue-400 to-sky-300",
        image:
          "/portfolio/certificates/keras-ile-derin-ogrenme-algoritmalari.png",
      },
      {
        name: "C Programming Language",
        issuer: "BTK Akademi",
        date: "May 2025",
        description:
          "Intensive training covering core syntax and practical applications in both low-level and high-level programming. Provides a solid foundation for systems-level development and hardware architecture.",
        color: "from-blue-400 to-sky-300",
        image: "/portfolio/certificates/c-programlama-dili.png",
      },
    ],
  },
  subscriptionTracker: {
    repoDescription: "",
    intro:
      "A simple subscription tracking service built with Node.js and Express. It allows users to manage their subscriptions, receive reminder emails before renewals, and get notifications when a subscription is cancelled.",
    featuresTitle: "Features",
    features: [
      "Track and manage user subscriptions",
      "Automated email reminders before subscription renewals",
      "Email notifications on subscription creation and cancellation",
      "Workflow automation using Upstash Workflow and QStash",
      "API documentation available via Swagger",
    ],
    gettingStarted: "Getting Started",
    cloneStep: "Clone the repository using the command below:",
    installBefore: "Install dependencies with",
    installAfter: "",
    envStep: "Set up your environment variables",
    startBefore: "Start the server with",
    startAfter: "",
    devBefore: "To refresh the server on change, use",
    devAfter: "",
    qstashBefore: "To run QStash server locally, use",
    qstashAfter: "",
    lastUpdated: "Last updated:",
  },
  chip8: {
    intro:
      "A CHIP‑8 emulator written in Go, using SDL3 for graphics, input, and audio. I built it to learn emulation development. Any feedback is greatly appreciated.",
    quickStart: "Quick Start",
    prerequisites: "Prerequisites",
    prereqList: ["Go (tested with 1.23.1)", "SDL3 runtime"],
    sdlBinding: "SDL 3 Go Binding",
    buildRun: "Build & Run",
    cloneLabel: "Clone the repository:",
    runDirectLabel: "Run a ROM directly:",
    buildLabel: "Or build a binary and run it:",
    romsNote: "Place <code>.ch8</code> ROMs under <code>./roms/</code>.",
    controls: "Controls",
    chip8Keypad: "CHIP‑8 Keypad",
    mappedKeys: "Mapped Keys",
    shortcutsTitle: "Additional Shortcuts",
    shortcuts: [
      { key: "Esc", desc: "Quit" },
      { key: "Space", desc: "Pause / Resume" },
      { key: "R", desc: "Reload current ROM" },
      { key: "O", desc: "Decrease volume" },
      { key: "P", desc: "Increase volume" },
      { key: "J", desc: "Decrease color lerp rate" },
      { key: "K", desc: "Increase color lerp rate" },
    ],
    configTitle: "Configuration",
    tableHeaders: ["Parameter", "Type", "Default Value", "Description"],
    configs: [
      {
        param: "name",
        type: "string",
        def: "roms/tests/1-chip8-logo.ch8",
        desc: 'The ROM file to load. Example: <code>name="games/Tank.ch8"</code> will load <code>roms/games/Tank.ch8</code>.',
      },
      {
        param: "scale",
        type: "uint32",
        def: "10",
        desc: "Scales the window size. Each CHIP-8 pixel is drawn as a <code>scale × scale</code> square.",
      },
      {
        param: "pixelOutlines",
        type: "bool",
        def: "false",
        desc: "If <code>true</code>, draws outlines around pixels for a grid-like effect.",
      },
      {
        param: "instsPerSecond",
        type: "uint32",
        def: "500",
        desc: "The emulated CPU speed in instructions per second (like the clock rate / Hz). Higher values = faster emulation.",
      },
      {
        param: "colorLerpRate",
        type: "float32",
        def: "0.7",
        desc: "Controls how fast colors transition (lerp rate). Smaller values = slower transitions, larger values = snappier transitions.",
      },
    ],
    romsUsed: "ROMs Used",
    testRomsLabel: "Test ROMs:",
    gamesLabel: "Games:",
    lastUpdated: "Last updated: 12.02.2026",
  },
  actionRpgTemplate: {
    intro:
      "This is an action RPG game template created in Godot 4.4. The template provides a modular project structure, reusable components, and integrated tools to help people get started on their own ARPG project.",
    assetsTitle: "Used assets and addons",
    assets: [
      {
        label: "Ninja Adventure Asset Pack by pixel-boy",
        href: "https://pixel-boy.itch.io/ninja-adventure-asset-pack",
      },
      {
        label: "Dialogue Manager by nathanhoad",
        href: "https://godotengine.org/asset-library/asset/1207",
      },
      {
        label: "Script-IDE by Maran23",
        href: "https://godotengine.org/asset-library/asset/2206",
      },
    ],
    lastUpdated: "Last updated: 11.25.2026",
  },
  skribbleClone: {
    intro:
      "A skribble-like game built with Go on the backend and React on the frontend.",
    techStackTitle: "Tech Stack",
    frontendTitle: "Frontend",
    frontendItems: [
      "<strong>Core:</strong> React, TypeScript, React Router DOM",
      "<strong>State Management:</strong> Zustand",
      "<strong>Styling &amp; UI:</strong> Tailwind CSS, DaisyUI components, and React Icons",
    ],
    backendTitle: "Backend",
    backendItems: [
      "<strong>Core:</strong> Go",
      "<strong>Websockets:</strong> <code>gorilla/websocket</code>",
      "<strong>Concurrency:</strong> Goroutines and Channels for broadcasting payloads, <code>sync.Mutex</code> for safe game state management across concurrent client connections.",
    ],
    gettingStartedTitle: "Getting Started",
    prerequisitesTitle: "Prerequisites",
    prerequisites: [
      "Node.js and npm/yarn installed.",
      "Go installed (1.18+ recommended).",
    ],
    backendStepTitle: "1. Start the Go Backend",
    backendNavStep: "Navigate to <code>backend</code> directory.",
    backendInstallStep: "Install the Websocket dependency:",
    backendRunStep: "Run the server:",
    backendListeningNote:
      "The server will start listening on port <code>8080</code>.",
    frontendStepTitle: "2. Start the React Frontend",
    frontendNavStep: "Navigate to <code>frontend</code> directory.",
    frontendInstallStep: "Install dependencies:",
    frontendDevStep: "Start the development server:",
  },
  reactTodoApp: {
    imageAlt: "React Todo App screenshot",
    intro:
      "This is a simple Todo List application built with React. Users can add, delete, and rearrange tasks using intuitive controls. The app provides a clean interface for managing daily tasks, making it easier to stay organized.",
    featuresTitle: "Features",
    features: [
      "<b>Add Tasks:</b> Users can input a new task and add it to the list.",
      "<b>Delete Tasks:</b> Users can remove any task from the list.",
      "<b>Move Tasks:</b> Users can rearrange tasks by moving them up or down in the list.",
      "<b>Responsive Design:</b> The app is designed to be user-friendly and responsive.",
      "<b>Save Tasks:</b> Tasks are automatically saved in local storage and will persist even after refreshing the page.",
    ],
    gettingStartedTitle: "Getting Started",
    installationTitle: "Installation",
    cloneStep: "Clone the repo:",
    navStep: "Navigate to the project directory:",
    installStep: "Install the dependencies:",
    devStep: "Run the development server:",
    usageTitle: "Usage",
    usageItems: [
      'Type a task in the input field and click the "Add" button to add it to the list.',
      'Click the "Delete" button next to any task to remove it from the list.',
      'Use the "Move Up" and "Move Down" buttons to rearrange tasks.',
    ],
    lastUpdated: "Last updated: 12.03.2026",
  },
};
