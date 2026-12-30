import profile from "../assets/images/profile.webp";
import gpt2Run from "./gpt2Run.json";
import transitDemand from "./transitDemand.json";

const EEG_PAPER = "https://doi.org/10.1109/ICHORA69329.2026.11537187";
const TRANSIT_PAPER = "https://doi.org/10.1109/ICHORA69329.2026.11537204";
export const EMAIL = "arkinediz@gmail.com";

export const NAV_LINKS = [
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Publications", href: "#publications" },
    { label: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
    name: "Ediz Arkın Kobak",
    summary: "Computer engineer working on machine learning, with two IEEE conference papers and a GPT-2 trained from scratch.",
    image: profile,
    links: [
        { label: "Download CV", href: "/Ediz_Arkin_Kobak_CV.pdf" },
        { label: "GitHub", href: "https://github.com/EdizArkin" },
        { label: "Email", href: `mailto:${EMAIL}` },
    ],
};

export const PROJECTS = [
    {
        title: "EEG Cognitive Progression Analysis",
        meta: ["IEEE ICHORA 2026", "First author, oral presentation"],
        summary: "Detecting mild cognitive impairment from EEG features, and predicting whether it progresses between two visits.",
        intervals: {
            rows: [
                { label: "Diagnosis", detail: "82 people, XGBoost", value: 87.92, margin: 6.71, chance: 53.7 },
                { label: "Prognosis", detail: "47 people, KNN", value: 61.51, margin: 13.86, chance: 50 },
            ],
            caption: "Accuracy in percent, with 95% intervals. The prognosis interval includes chance level, so that result is not conclusive. Numbers as",
            source: { label: "reported in the paper", href: EEG_PAPER },
        },
        details: [
            "I built the Python pipeline on a public Harvard Dataverse dataset. It joins pre-extracted EEG features with clinical scores, cleans and imputes the data, compares classifiers for diagnosis and for change between visits, and maps group differences across the scalp with MNE-Python.",
            "Diagnosis was tested with 5-fold cross-validation, prognosis with leave-one-out. The cohort is small and comes from a single dataset, with no external validation: this is a pilot study, not a clinical tool.",
            "The work came out of an interdisciplinary team project at Izmir University of Economics. Built with pandas, scikit-learn, XGBoost and MNE-Python.",
        ],
        links: [
            { label: "Paper", href: EEG_PAPER },
            { label: "Code", href: "https://github.com/EdizArkin/EEG-Cognitive-Progression-Analysis-Early-Diagnosis" },
        ],
    },
    {
        title: "Istanbul Transit Analytics",
        meta: ["IEEE ICHORA 2026"],
        summary: "When Istanbul travels, and how well its passenger demand can be predicted, from 96 million hourly records.",
        demand: {
            ...transitDemand,
            caption: "Millions of passengers by weekday and hour, March to October 2024. The time windows differ in length. The daily forecast has a mean error (MAPE) of 5.83%,",
            source: { label: "as reported in the paper", href: TRANSIT_PAPER },
        },
        details: [
            "I proposed the idea and was a major contributor to the analysis code. We cleaned the records from the city’s open data portal, grouped the hours into time windows, and modelled demand level, volume and daily patterns.",
            "The forecast is a SARIMA model of daily system-wide demand. For passenger volume by line, transport mode and time, a Random Forest regression reached R² 0.967 and WMAPE 11.66%, also reported in the paper.",
            "The regression’s test records were drawn at random from the same months, so those scores do not measure accuracy on future dates. Bus demand covers only the ten busiest lines. Built with pandas, scikit-learn and statsmodels.",
        ],
        links: [
            { label: "Paper", href: TRANSIT_PAPER },
            { label: "Code", href: "https://github.com/EdizArkin/istanbul-transit-analytics-ai" },
        ],
    },
    {
        title: "From backpropagation to GPT-2",
        meta: ["YZ50, Freya’s AI programme", "2026"],
        summary: "Every part of a language model built from scratch, ending with a 124M-parameter GPT-2 trained on a laptop.",
        training: {
            ...gpt2Run,
            caption: "The model picked up English words and local grammar, but little knowledge: on the HellaSwag benchmark it is not significantly better than its own random initialization. All steps are in the",
            source: { label: "training notebook", href: "https://github.com/EdizArkin/yz50/blob/main/week-12/training_gpt2.ipynb" },
        },
        details: [
            "Twelve weeks of notebooks, following the approach of Andrej Karpathy’s “Zero to Hero”: an autograd engine, bigram and MLP language models, manual backpropagation, WaveNet, self-attention, a BPE tokenizer, and finally GPT-2 with its own data loader, checkpoints and evaluation, in PyTorch.",
            "The final run took 51 minutes on 39.3M tokens of FineWeb-Edu, which is very little for a model of this size. Validation loss fell from 10.96 to 5.19; OpenAI’s pretrained GPT-2 scores 3.64 on the same data.",
            "HellaSwag accuracy is 26.05%, against 25.46% before training and 28.58% for OpenAI’s GPT-2. Guessing gives 25%.",
        ],
        links: [{ label: "Code", href: "https://github.com/EdizArkin/yz50" }],
    },
];

export const OTHER_PROJECTS = [
    {
        title: "Freya Agent Builder",
        meta: ["Solo project, 2026", "Freya × YC hackathon"],
        summary: "Turns a bank’s written brief and its OpenAPI file into a working phone agent, with one command.",
        details: [
            "Claude reads the brief and writes a compact specification. From there everything is deterministic: the spec is checked against the bank’s API, compiled into a Freya workflow and checked again. Dates, amounts and tool-call limits are enforced by code, not left to the phone model.",
            "The command publishes the agent and verifies the published version. Given test customers, it also simulates calls, proposes wording changes, and keeps or rolls back each one.",
            "Turkish calls have only been tested offline. Deploying needs the hackathon’s starter kit, which is not in the repository.",
        ],
        links: [{ label: "Code", href: "https://github.com/EdizArkin/freya-agent-builder" }],
    },
    {
        title: "MultiCommSim",
        meta: ["TÜBİTAK UZAY, 2025"],
        summary: "A simulator for many client-server pairs that communicate over a single IP, each in its own Docker container.",
        details: [
            "Java clients and servers, a Flask API that controls the containers, and a React interface. In the second version I removed the central router, so containers talk to each other directly over TCP; that version is on a separate branch.",
            "Requirements, design and final reports are in the repository.",
        ],
        links: [{ label: "Code", href: "https://github.com/EdizArkin/TUBITAK-UZAY-MultiCommSim" }],
    },
    {
        title: "PyDBControl",
        meta: ["TÜBİTAK UZAY, 2025"],
        summary: "An installable Python package for creating, filling and comparing PostgreSQL tables.",
        details: [
            "It creates tables from SQL files, fills them with rows that respect their constraints, compares tables, and logs every action.",
        ],
        links: [{ label: "Code", href: "https://github.com/EdizArkin/TUBITAK-UZAY-PyDBControl" }],
    },
    {
        title: "ATLAS",
        meta: ["Capstone, team of five", "2026"],
        summary: "Offline-first disaster-management system for AKUT search-and-rescue teams: a Flutter mobile app, a Next.js command dashboard, a Firebase backend, and Bluetooth Low Energy sync between devices when there is no connection.",
    },
    {
        title: "OmnIDE",
        meta: ["Team project"],
        summary: "Desktop app that compiles, runs and scores batches of student programming assignments. React, FastAPI, SQLite and Electron.",
        links: [{ label: "Code", href: "https://github.com/EdizArkin/OmnIDEv1.1" }],
    },
    {
        title: "Class Assignment System",
        meta: ["Team project"],
        summary: "JavaFX desktop app that imports courses from CSV and assigns them to classrooms with a best-fit algorithm.",
        links: [{ label: "Code", href: "https://github.com/EdizArkin/ClassAssignmentSystem" }],
    },
    {
        title: "BOOKSHOOK",
        meta: ["Team project"],
        summary: "JavaFX desktop app for managing a book library, with JSON import and export.",
        links: [{ label: "Code", href: "https://github.com/EdizArkin/BOOKSHOOK" }],
    },
];

export const EXPERIENCE = [
    {
        role: "Research Fellow",
        organization: "Freya (YC S25)",
        period: "Sep 2026 – present",
        description: "Selected through YZ50, Freya’s programme for AI researchers in Türkiye. I wrote “PaliGemma 2: Should a Vision-Language Model Think Bigger or See Better?”, with my own Turkish scene-text OCR experiment comparing the 224 px and 448 px checkpoints.",
        links: [
            { label: "Medium", href: "https://medium.com/@arkinediz" },
            { label: "Experiment code", href: "https://github.com/EdizArkin/yz50/tree/main/researchFellow/paligemma2" },
        ],
    },
    {
        role: "Software Developer Intern",
        organization: "TÜBİTAK UZAY, Space Technologies Research Institute",
        period: "Jun 2025 – Jul 2025",
        description: "Designed and built MultiCommSim, a communication simulator, and PyDBControl, a Python package for PostgreSQL.",
    },
    {
        role: "Undergraduate Teaching Assistant",
        organization: "Izmir University of Economics",
        period: "Mar 2025 – Jan 2026",
        description: "Mentored students in Java and object-oriented programming (SE 116) and supported digital design labs in Verilog (EEE 242).",
    },
    {
        role: "Software Developer Intern (voluntary)",
        organization: "TRMekatronik, System Design Department",
        period: "Jul 2024 – Aug 2024",
        description: "Automated software tests for ground testing of defence systems in C++ and Qt, and made the test reports clearer and more accurate.",
    },
];

export const PUBLICATIONS = [
    {
        title: "AI-Driven Brain Signal Analysis for Early Detection and Diagnosis of Neurological Disorders",
        venue: "8th International Congress on Human-Computer Interaction, Optimization and Robotic Applications (ICHORA), IEEE",
        meta: ["2026", "First author, oral presentation"],
        doi: "10.1109/ICHORA69329.2026.11537187",
        href: EEG_PAPER,
    },
    {
        title: "Temporal and Spatial Dynamics of Public Transit in Istanbul: A Data-Driven Analysis of Passenger Demand Patterns",
        venue: "8th International Congress on Human-Computer Interaction, Optimization and Robotic Applications (ICHORA), IEEE",
        meta: ["2026"],
        doi: "10.1109/ICHORA69329.2026.11537204",
        href: TRANSIT_PAPER,
    },
];

export const TECH_STACK = [
    { category: "Machine learning and data", skills: ["Python", "NumPy", "pandas", "scikit-learn", "XGBoost", "PyTorch", "TensorFlow", "Hugging Face Transformers", "MNE-Python"] },
    { category: "Programming languages", skills: ["Python", "Java", "C", "C++", "C#", "SQL"] },
    { category: "Software engineering", skills: ["PostgreSQL", "MySQL", "Docker", "Git", "Linux", "Spring Boot", "Flask", "FastAPI", "React", "LaTeX"] },
];

export const SOCIAL_LINKS = [
    { href: "https://github.com/EdizArkin", label: "GitHub" },
    { href: "https://www.linkedin.com/in/ediz-arkin-kobak/", label: "LinkedIn" },
];
