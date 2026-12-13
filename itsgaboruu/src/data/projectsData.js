import placeholderImg from "../assets/images/placeholder.png";
import projectvault_thumbnail from "../assets/images/projects/projectvault_thumbnail_dark.webp";
import hourglass_thumbnail from "../assets/images/projects/hourglass_thumbnail.webp";
import hourglass_1 from "../assets/images/projects/hourglass_1.webp";
import hourglass_2 from "../assets/images/projects/hourglass_2.webp";
import hourglass_3 from "../assets/images/projects/hourglass_3.webp";
import hourglass_4 from "../assets/images/projects/hourglass_4.webp";
import lmqt_thumbnail from "../assets/images/projects/lmqt_thumbnail.webp";
import lmqt_1 from "../assets/images/projects/lmqt_1.webp";
import lmqt_2 from "../assets/images/projects/lmqt_2.webp";
import battle_ship_thumbnail from "../assets/images/projects/battleship_thumbnail.webp";
import battle_ship_1 from "../assets/images/projects/battleship_1.webp";
import battle_ship_2 from "../assets/images/projects/battleship_2.webp";
import battle_ship_3 from "../assets/images/projects/battleship_3.webp";
import battle_ship_4 from "../assets/images/projects/battleship_4.webp";

const projectsData = [
  {
    id: 1,
    link: "/projects/hourglass",
    title: "Hourglass",
    descriptionShort:
      "An advanced time-tracking application designed for gatcha games events.",
    descriptionLong: [
      "Hourglass is a mobile application developed using React Native that helps users track time-limited events in gatcha games. It features customizable timers, notifications, and an intuitive user interface to ensure players never miss important in-game events.",
      "The app allows users to set multiple timers for different events, view countdowns, and receive alerts when events are about to start or end. It is designed to be lightweight and efficient, making it perfect for gamers on the go.",
      "By far my most complex application, it helped me to improve my skills in React Native and TypeScript development.",
    ],
    technologies: ["React Native", "TypeScript", "MySQL"],
    thumbnail: hourglass_thumbnail,
    images: [hourglass_1, hourglass_2, hourglass_3, hourglass_4],
    githubUrl: "https://github.com/Gaboruuu/Hourglass",
    liveUrl: "",
    featured: true,
    category: "mobile",
    keyFeatures: [
      "Customizable timers",
      "Push notifications",
      "User-friendly interface",
      "Time zone support",
      "Lightweight and efficient",
      "Offline functionality",
      "Event history tracking",
      "Theme customization",
      "Filtering and sorting of events",
      "Cross-platform compatibility (iOS and Android)",
    ],
  },
  {
    id: 2,
    link: "/projects/project-vault",
    title: "Project Vault",
    descriptionShort:
      "A early verion of a personal portfolio website to showcase my projects and skills.",
    descriptionLong: [
      "Project Vault is the early version of my personal portfolio website designed to showcase my projects, skills, and experience as a developer. The website features a clean and modern design, with easy navigation and responsive layout to ensure optimal viewing on all devices.",
      "Its initial purpose was to familiarize myself with React and Material-UI, while also providing a platform to present my work to potential employers and collaborators.",
      "It later only served as a foundation for the current website you are browsing right now.",
    ],
    technologies: ["React", "Material-UI", "JavaScript", "CSS"],
    thumbnail: projectvault_thumbnail,
    keyFeatures: [
      "Responsive design for all devices",
      "Clean and modern UI",
      "Project showcase",
    ],
    images: [placeholderImg, placeholderImg, placeholderImg, placeholderImg],
    githubUrl: "https://github.com/Gaboruuu/Project-Vault-Redesign",
    liveUrl: "",
    featured: true,
    category: "web",
  },

  {
    id: 3,
    link: "/projects/battle-ship",
    title: "Battle Ship",
    descriptionShort: "A classic Battleship game implemented in Python.",
    descriptionLong: [
      "This is a console-based implementation of the classic Battleship game using Python and Pygame",
      "The game features a graphical interface created with Pygame, allowing players to place their ships and make guesses on a grid.",
      "The player can customize the number and size of the ships as well as the board size",
      "The game is played agains a simple implemented AI.",
    ],
    technologies: ["Python", "Pygame"],
    thumbnail: battle_ship_thumbnail,
    images: [battle_ship_1, battle_ship_2, battle_ship_3, battle_ship_4],
    githubUrl: "https://github.com/Gaboruuu/Battle-Ship",
    liveUrl: "",
    featured: false,
    category: "python",
    keyFeatures: [
      "Single-player mode",
      "AI opponent",
      "Graphical interface",
      "Console interface",
      "Customizable game settings",
    ],
  },
  {
    id: 4,
    link: "/projects/local-movie-qt",
    title: "Local Movie QT",
    descriptionShort:
      "An C++/Qt application for managing a local movie collection.",
    descriptionLong: [
      "Local Movie QT is a desktop application developed using C++ and the Qt framework that simulate a simple local movie database manager.",
      "The app in devided into two main sections: admin and user section. The admin section allows users to add, edit, and delete movie entries, while the user section enables users to browse, add to watchlist, and rate movies as well as play the trailers.",
      "While the application is functional, it is primarily a learning project to enhance my skills in C++ and Qt development.",
    ],
    technologies: ["C++", "Qt"],
    thumbnail: lmqt_thumbnail,
    images: [lmqt_1, lmqt_2],
    githubUrl: "https://github.com/Gaboruuu/LocalMovieQT",
    liveUrl: "",
    featured: true,
    category: "QT",
    keyFeatures: [
      "Admin and user sections",
      "Movie management (add, edit, delete)",
      "Watchlist functionality",
      "Movie rating system",
      "Trailer playback",
      "Lightweight and efficient",
      "Export movie list to CSV and HTML",
      "Search and filter movies",
    ],
  },
  {
    id: 5,
    link: "/projects/interpreter",
    title: "Toy Language Interpreter",
    descriptionShort:
      "A fully functional interpreter for a custom toy programming language, built in Java with a JavaFX GUI.",
    descriptionLong: [
      "This interpreter executes programs written in a custom toy language, supporting variable declarations, arithmetic and logical expressions, conditional statements, loops, and heap memory management with garbage collection.",
      "The project implements a multi-threaded execution model using Java's ExecutorService, where programs can spawn new threads via a fork statement. Each thread has its own execution stack and symbol table, while sharing a common heap, output buffer, and lock table for mutual exclusion.",
      "Built with a clean MVC architecture, the application features a JavaFX GUI that lets users select from predefined programs and step through their execution, observing the state of the execution stack, symbol table, heap, and output in real time.",
    ],
    technologies: ["Java", "JavaFX", "MVC"],
    thumbnail: placeholderImg,
    images: [placeholderImg, placeholderImg],
    githubUrl: "https://github.com/Gaboruuu/Interpreter",
    liveUrl: "",
    featured: false,
    category: "desktop",
    keyFeatures: [
      "Custom toy language execution",
      "Multi-threaded program states via fork",
      "Heap memory with garbage collection",
      "Type checking before execution",
      "Lock/unlock synchronization primitives",
      "File I/O support",
      "Step-by-step execution in GUI",
      "Real-time state visualization",
      "18 statement types",
      "Program selector with multiple examples",
    ],
  },
];

// Romanian versions of the translatable fields, keyed by project id.
// A missing field falls back to the English one.
const projectsDataRo = {
  1: {
    descriptionShort:
      "O aplicație avansată de urmărire a timpului, concepută pentru evenimentele din jocurile gacha.",
    descriptionLong: [
      "Hourglass este o aplicație mobilă dezvoltată în React Native care îi ajută pe utilizatori să urmărească evenimentele limitate în timp din jocurile gacha. Include temporizatoare personalizabile, notificări și o interfață intuitivă, astfel încât jucătorii să nu rateze niciodată evenimentele importante din joc.",
      "Aplicația permite setarea mai multor temporizatoare pentru evenimente diferite, afișarea numărătorilor inverse și primirea de alerte când evenimentele sunt pe cale să înceapă sau să se încheie. Este concepută să fie ușoară și eficientă, perfectă pentru jucătorii mereu în mișcare.",
      "Este de departe cea mai complexă aplicație a mea și m-a ajutat să îmi îmbunătățesc abilitățile de dezvoltare în React Native și TypeScript.",
    ],
    keyFeatures: [
      "Temporizatoare personalizabile",
      "Notificări push",
      "Interfață ușor de folosit",
      "Suport pentru fusuri orare",
      "Ușoară și eficientă",
      "Funcționare offline",
      "Istoricul evenimentelor",
      "Personalizarea temei",
      "Filtrarea și sortarea evenimentelor",
      "Compatibilitate cross-platform (iOS și Android)",
    ],
  },
  2: {
    descriptionShort:
      "O versiune timpurie a site-ului meu de portofoliu, pentru prezentarea proiectelor și abilităților mele.",
    descriptionLong: [
      "Project Vault este versiunea timpurie a site-ului meu de portofoliu, creat pentru a-mi prezenta proiectele, abilitățile și experiența de dezvoltator. Site-ul are un design curat și modern, o navigare ușoară și un layout responsive pentru o afișare optimă pe toate dispozitivele.",
      "Scopul său inițial a fost să mă familiarizez cu React și Material-UI, oferind în același timp o platformă în care să îmi prezint munca potențialilor angajatori și colaboratori.",
      "Ulterior a servit doar ca fundație pentru site-ul actual, pe care îl vizitezi chiar acum.",
    ],
    keyFeatures: [
      "Design responsive pentru toate dispozitivele",
      "Interfață curată și modernă",
      "Prezentarea proiectelor",
    ],
  },
  3: {
    descriptionShort: "Jocul clasic Battleship implementat în Python.",
    descriptionLong: [
      "Aceasta este o implementare în consolă a clasicului joc Battleship, realizată în Python și Pygame.",
      "Jocul are o interfață grafică creată cu Pygame, care le permite jucătorilor să își plaseze navele și să ghicească pozițiile pe o grilă.",
      "Jucătorul poate personaliza numărul și dimensiunea navelor, precum și dimensiunea tablei de joc.",
      "Jocul se joacă împotriva unui AI simplu.",
    ],
    keyFeatures: [
      "Mod single-player",
      "Adversar AI",
      "Interfață grafică",
      "Interfață în consolă",
      "Setări de joc personalizabile",
    ],
  },
  4: {
    descriptionShort:
      "O aplicație C++/Qt pentru gestionarea unei colecții locale de filme.",
    descriptionLong: [
      "Local Movie QT este o aplicație desktop dezvoltată în C++ și Qt care simulează un manager simplu pentru o bază de date locală de filme.",
      "Aplicația este împărțită în două secțiuni principale: administrator și utilizator. Secțiunea de administrator permite adăugarea, editarea și ștergerea filmelor, iar secțiunea de utilizator permite răsfoirea filmelor, adăugarea lor în watchlist, evaluarea lor și redarea trailerelor.",
      "Deși aplicația este funcțională, este în primul rând un proiect de învățare, menit să îmi îmbunătățească abilitățile în C++ și Qt.",
    ],
    keyFeatures: [
      "Secțiuni de administrator și utilizator",
      "Gestionarea filmelor (adăugare, editare, ștergere)",
      "Funcționalitate de watchlist",
      "Sistem de evaluare a filmelor",
      "Redarea trailerelor",
      "Ușoară și eficientă",
      "Exportul listei de filme în CSV și HTML",
      "Căutarea și filtrarea filmelor",
    ],
  },
  5: {
    descriptionShort:
      "Un interpretor complet funcțional pentru un limbaj de programare didactic, construit în Java cu o interfață JavaFX.",
    descriptionLong: [
      "Acest interpretor execută programe scrise într-un limbaj didactic propriu, cu suport pentru declararea variabilelor, expresii aritmetice și logice, instrucțiuni condiționale, bucle și gestionarea memoriei heap cu garbage collection.",
      "Proiectul implementează un model de execuție multi-threaded folosind ExecutorService din Java, în care programele pot crea fire de execuție noi prin instrucțiunea fork. Fiecare fir are propria stivă de execuție și tabelă de simboluri, dar partajează un heap comun, un buffer de ieșire și o tabelă de lock-uri pentru excludere mutuală.",
      "Construită pe o arhitectură MVC curată, aplicația are o interfață JavaFX care le permite utilizatorilor să aleagă dintre programe predefinite și să le execute pas cu pas, urmărind în timp real starea stivei de execuție, a tabelei de simboluri, a heap-ului și a ieșirii.",
    ],
    keyFeatures: [
      "Execuția unui limbaj didactic propriu",
      "Stări de program multi-threaded prin fork",
      "Memorie heap cu garbage collection",
      "Verificarea tipurilor înainte de execuție",
      "Primitive de sincronizare lock/unlock",
      "Suport pentru operații I/O cu fișiere",
      "Execuție pas cu pas în interfață",
      "Vizualizarea stării în timp real",
      "18 tipuri de instrucțiuni",
      "Selector de programe cu mai multe exemple",
    ],
  },
};

// Returns the project with its text fields in the given language.
export const localizeProject = (project, language) =>
  language?.startsWith("ro")
    ? { ...project, ...projectsDataRo[project.id] }
    : project;

export default projectsData;
