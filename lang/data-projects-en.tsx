/**
 * Project information (English) — synced with CV & GitHub repositories
 */

import voterPredictionImg from "../public/img/projects/VoterPredictionSystem.webp";
import roadAccidentImg from "../public/img/projects/RoadAccidentPrediction.webp";
import articlesApiImg from "../public/img/projects/ArticlesAPI.webp";
import neuralNetImg from "../public/img/projects/NeuralNetwork.png";
import rayTracingImg from "../public/img/projects/RayTracing.png";

const projects = [
  {
    id: 1,
    title: "Voter Prediction System (Flask + ML)",
    description: "AI-driven voter preference prediction platform built with Flask, SQLAlchemy, and Scikit-learn. Features secure authentication, admin model operations, live monitoring, retraining, and audit logging.",
    image_path: voterPredictionImg,
    link: "https://github.com/kipkorirfelix/Votes-predicting-model-based-on-Social-Media-Usage-SMU-",
    color: "#0f766e",
  },
  {
    id: 2,
    title: "Road Accident Prediction Model (Python)",
    description: "End-to-end machine learning pipeline predicting road-accident risk from structured input data, including data preparation, model training, and reproducible trained-model artifacts.",
    image_path: roadAccidentImg,
    link: "https://github.com/kipkorirfelix/road-accident-predicting-model",
    color: "#b45309",
  },
  {
    id: 3,
    title: "Articles API (Java REST Backend)",
    description: "Java-based REST backend service structured around modular endpoint routing, service logic, and clean maintainable architecture for article operations.",
    image_path: articlesApiImg,
    link: "https://github.com/Felixtyler254/ArticlesAPI",
    color: "#0b3b8a",
  },
];

export default projects;

