import { Github, Linkedin, Mail } from "lucide-react";
import profile from "../assets/images/profile.jpg";
import multiCommSim from "../assets/images/MultiCommSim.png";
import gpt2Run from "./gpt2Run.json";
import transitDemand from "./transitDemand.json";

const EEG_PAPER = "https://doi.org/10.1109/ICHORA69329.2026.11537187";
const TRANSIT_PAPER = "https://doi.org/10.1109/ICHORA69329.2026.11537204";
const EMAIL = "mailto:arkinediz@gmail.com";

export const NAV_LINKS = [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Experience", href: "#experience" },
    { label: "Publications", href: "#publications" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
];

export const HERO_CONTENT = {
    name: "Ediz Arkın Kobak",
    role: "Computer engineer working on machine learning",
    bio: [
        "I have two papers at IEEE ICHORA 2026: one on detecting cognitive impairment from EEG, one on public transit demand in Istanbul. To understand language models, I build them from scratch.",
        "I am a Research Fellow at Freya (YC S25). I hold a B.Sc. in Computer Engineering from Izmir University of Economics (2026, CGPA 3.50/4.00, ranked 3rd of 52).",
    ],
    image: profile,
    links: [
        { label: "Read the EEG paper", href: EEG_PAPER },
        { label: "See my code", href: "https://github.com/EdizArkin" },
        { label: "Email me", href: EMAIL },
    ],
};

export const GPT2_RUN = {
    ...gpt2Run,
    title: "A GPT-2 I trained from random weights",
    setup: "124M parameters, 39.3M tokens of FineWeb-Edu, 51 minutes on a laptop GPU.",
    result: "Validation loss fell from 10.96 to 5.19. The model picked up English words and local grammar, but not the knowledge that HellaSwag tests. It scores 26.05% there, not significantly different from the 25.46% of its own random initialization.",
    link: { label: "Training notebook", href: "https://github.com/EdizArkin/yz50/blob/main/week-12/training_gpt2.ipynb" },
};

export const PROJECTS = [
    {
        title: "EEG Cognitive Progression Analysis",
        meta: "First author, oral presentation at IEEE ICHORA 2026",
        problem: "Can features from EEG and event-related potentials help detect mild cognitive impairment (MCI) early, and show whether a person improves or declines between two visits?",
        approach: "I built the Python pipeline on a public Harvard Dataverse dataset. It joins pre-extracted EEG features with clinical scores, cleans and imputes the data, compares classifiers for diagnosis and for change between visits, and maps group differences across the scalp with MNE-Python.",
        result: "The work was published at IEEE ICHORA 2026, with an oral presentation. It came out of an interdisciplinary team project at Izmir University of Economics.",
        limits: "The cohort is small and comes from a single dataset, with no external validation. This is a pilot study, not a clinical tool.",
        techStack: ["Python", "pandas", "scikit-learn", "XGBoost", "MNE-Python"],
        links: [
            { label: "Paper", href: EEG_PAPER },
            { label: "Code", href: "https://github.com/EdizArkin/EEG-Cognitive-Progression-Analysis-Early-Diagnosis" },
        ],
    },
    {
        title: "Istanbul Transit Analytics",
        meta: "IEEE ICHORA 2026",
        problem: "When does Istanbul travel, and how well can passenger volume be predicted from line, transport mode and time?",
        approach: "I proposed the idea and was a major contributor to the analysis code. We cleaned 96 million hourly records from the city's open data portal (March to October 2024), grouped the hours into time windows, and modelled demand level, volume and daily patterns.",
        result: "A Random Forest regression on the aggregated records reached R² 0.967 and WMAPE 11.66% on held-out data. For daily system-wide demand, a SARIMA forecast reached a MAPE of 5.83%,",
        resultSource: { label: "as reported in the paper", href: TRANSIT_PAPER },
        limits: "The regression's held-out records were drawn at random from the same months, so those scores do not measure accuracy on future dates. Bus demand covers only the ten busiest lines.",
        techStack: ["Python", "pandas", "scikit-learn", "statsmodels"],
        demand: {
            ...transitDemand,
            caption: "Passengers by weekday and time window, in millions, summed over the cleaned dataset. Windows differ in length.",
        },
        links: [
            { label: "Paper", href: TRANSIT_PAPER },
            { label: "Code", href: "https://github.com/EdizArkin/istanbul-transit-analytics-ai" },
        ],
    },
    {
        title: "YZ50: from backpropagation to GPT-2",
        meta: "Freya's YZ50 AI programme, 2026",
        problem: "Understand how language models work by building every part instead of calling a library.",
        approach: "Twelve weeks of notebooks, following the approach of Andrej Karpathy's \"Zero to Hero\": an autograd engine, bigram and MLP language models, manual backpropagation, WaveNet, self-attention, a BPE tokenizer, and finally GPT-2 with its own data loader, checkpoints and evaluation.",
        result: "I trained the 124M-parameter GPT-2 from random weights to a validation loss of 5.19. OpenAI's pretrained GPT-2 scores 3.64 on the same data.",
        limits: "39.3M tokens is very little for a model of this size. On HellaSwag it is not significantly better than its random initialization.",
        techStack: ["Python", "PyTorch"],
        links: [{ label: "Code", href: "https://github.com/EdizArkin/yz50" }],
    },
    {
        title: "Freya Agent Builder",
        meta: "Solo project, Freya × YC Build the Builder hackathon, 2026",
        problem: "Turn a bank's written brief and its OpenAPI file into a working phone agent, with no manual step.",
        approach: "Claude reads the brief and writes a compact specification. From there everything is deterministic: the spec is checked against the bank's API, compiled into a Freya workflow and checked again. Dates, amounts and tool-call limits are enforced by code, not left to the phone model.",
        result: "One command builds the agent, publishes it and verifies the published version. Given test customers, it also simulates calls, proposes wording changes, and keeps or rolls back each one.",
        limits: "Turkish calls have only been tested offline. Deploying needs the hackathon's starter kit, which is not in the repository.",
        techStack: ["Python", "Claude API", "OpenAPI"],
        links: [{ label: "Code", href: "https://github.com/EdizArkin/freya-agent-builder" }],
    },
    {
        title: "MultiCommSim and PyDBControl",
        meta: "TÜBİTAK UZAY internship, 2025",
        problem: "Simulate many client-server pairs that communicate over a single IP, and manage PostgreSQL tables from Python.",
        approach: "MultiCommSim runs Java clients and servers in Docker containers, with a Flask API and a React interface. PyDBControl is an installable Python package that creates tables from SQL files, fills them with rows that respect their constraints, and compares tables.",
        result: "In the second version of MultiCommSim I removed the central router, so containers talk to each other directly over TCP. Requirements, design and final reports are in the repository.",
        limits: "The version without the router is on a separate branch. PyDBControl works with PostgreSQL only.",
        techStack: ["Java", "Docker", "React", "Flask", "Python", "PostgreSQL"],
        image: { src: multiCommSim, alt: "MultiCommSim interface with client-server pairs and their message logs", width: 1852, height: 731 },
        links: [
            { label: "MultiCommSim code", href: "https://github.com/EdizArkin/TUBITAK-UZAY-MultiCommSim" },
            { label: "PyDBControl code", href: "https://github.com/EdizArkin/TUBITAK-UZAY-PyDBControl" },
        ],
    },
];

export const EARLIER_WORK = [
    {
        title: "ATLAS",
        meta: "Capstone, team of five, 2026",
        description: "Offline-first disaster-management system for AKUT search-and-rescue teams: a Flutter mobile app, a Next.js command dashboard, a Firebase backend, and Bluetooth Low Energy sync between devices when there is no connection.",
    },
    {
        title: "OmnIDE",
        meta: "Team project",
        description: "Desktop app that compiles, runs and scores batches of student programming assignments. React, FastAPI, SQLite and Electron.",
        href: "https://github.com/EdizArkin/OmnIDEv1.1",
    },
    {
        title: "Class Assignment System",
        meta: "Team project",
        description: "JavaFX desktop app that imports courses from CSV and assigns them to classrooms with a best-fit algorithm.",
        href: "https://github.com/EdizArkin/ClassAssignmentSystem",
    },
    {
        title: "BOOKSHOOK",
        meta: "Team project",
        description: "JavaFX desktop app for managing a book library, with JSON import and export.",
        href: "https://github.com/EdizArkin/BOOKSHOOK",
    },
];

export const EXPERIENCE = [
    {
        role: "Research Fellow",
        organization: "Freya (YC S25)",
        period: "Sep 2026 – present",
        description: "Selected through YZ50, Freya's programme for AI researchers in Türkiye. I wrote \"PaliGemma 2: Should a Vision-Language Model Think Bigger or See Better?\", with my own Turkish scene-text OCR experiment comparing the 224 px and 448 px checkpoints.",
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
        venue: "8th International Congress on Human-Computer Interaction, Optimization and Robotic Applications (ICHORA), IEEE, 2026",
        note: "First author, oral presentation",
        doi: "10.1109/ICHORA69329.2026.11537187",
        href: EEG_PAPER,
    },
    {
        title: "Temporal and Spatial Dynamics of Public Transit in Istanbul: A Data-Driven Analysis of Passenger Demand Patterns",
        venue: "8th International Congress on Human-Computer Interaction, Optimization and Robotic Applications (ICHORA), IEEE, 2026",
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
    { icon: Github, href: "https://github.com/EdizArkin", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/ediz-arkin-kobak/", label: "LinkedIn" },
    { icon: Mail, href: EMAIL, label: "Email" },
];
