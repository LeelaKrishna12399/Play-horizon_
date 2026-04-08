import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.js';
import { runSyllabusLoopDemos } from './syllabus-loops.js';

runSyllabusLoopDemos();

createRoot(document.getElementById('root')).render(
  React.createElement(React.StrictMode, null, React.createElement(App))
);
