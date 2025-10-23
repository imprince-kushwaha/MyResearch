import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import CodeEditor from "./components/CodeEditor/CodeEditor";
import PythonCodeEditor from "./components/CodeEditor/PythonCodeEditor";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/code" element={<CodeEditor />} />
          <Route path="/python_code" element={<PythonCodeEditor />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
