import React, { useState, useRef, useEffect } from "react";
import Editor from "@monaco-editor/react";
import "./CodeEditor.css";

const CodeEditor = () => {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("html");
  const [output, setOutput] = useState("");
  const fileInputRef = useRef(null);

  // Default code samples for each language
  const defaultCodes = {
    html: `<!DOCTYPE html>
<html>
<head>
    <title>Student Registration Form</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Arial', sans-serif;
        }
        body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
        }
        .form-container {
            background: white;
            padding: 40px;
            border-radius: 15px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            width: 100%;
            max-width: 500px;
        }
        h1 {
            text-align: center;
            color: #333;
            margin-bottom: 30px;
            font-size: 2rem;
        }
        .form-group {
            margin-bottom: 20px;
        }
        label {
            display: block;
            margin-bottom: 8px;
            color: #555;
            font-weight: bold;
        }
        input, select, textarea {
            width: 100%;
            padding: 12px;
            border: 2px solid #e1e1e1;
            border-radius: 8px;
            font-size: 16px;
            transition: border-color 0.3s;
        }
        input:focus, select:focus, textarea:focus {
            outline: none;
            border-color: #667eea;
        }
        textarea {
            resize: vertical;
            min-height: 100px;
        }
        .submit-btn {
            width: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 15px;
            border: none;
            border-radius: 8px;
            font-size: 18px;
            cursor: pointer;
            transition: transform 0.2s;
        }
        .submit-btn:hover {
            transform: translateY(-2px);
        }
    </style>
</head>
<body>
    <div class="form-container">
        <h1>Student Registration</h1>
        <form>
            <div class="form-group">
                <label for="name">Full Name</label>
                <input type="text" id="name" name="name" required>
            </div>
            
            <div class="form-group">
                <label for="email">Email Address</label>
                <input type="email" id="email" name="email" required>
            </div>
            
            <div class="form-group">
                <label for="grade">Grade Level</label>
                <select id="grade" name="grade" required>
                    <option value="">Select Grade</option>
                    <option value="6">Grade 6</option>
                    <option value="7">Grade 7</option>
                    <option value="8">Grade 8</option>
                    <option value="9">Grade 9</option>
                    <option value="10">Grade 10</option>
                </select>
            </div>
            
            <div class="form-group">
                <label for="hobbies">Hobbies & Interests</label>
                <textarea id="hobbies" name="hobbies" placeholder="Tell us about your hobbies..."></textarea>
            </div>
            
            <button type="submit" class="submit-btn">Register Now</button>
        </form>
    </div>
</body>
</html>`,

    javascript: `// Simple JavaScript Examples for Students

// Calculator Functions
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    if (b === 0) return "Cannot divide by zero!";
    return a / b;
}

// Student Grade Calculator
function calculateGrade(score) {
    if (score >= 90) return 'A';
    if (score >= 80) return 'B';
    if (score >= 70) return 'C';
    if (score >= 60) return 'D';
    return 'F';
}

// Simple Array Operations
const students = ['Alice', 'Bob', 'Charlie', 'Diana'];

// Display results
console.log("=== Calculator Results ===");
console.log("5 + 3 =", add(5, 3));
console.log("");
console.log("10 - 4 =", subtract(10, 4));
console.log("");
console.log("6 × 7 =", multiply(6, 7));
console.log("");
console.log("15 ÷ 3 =", divide(15, 3));
console.log("");

console.log("=== Grade Results ===");
console.log("Score 85 gets:", calculateGrade(85));
console.log("");
console.log("Score 92 gets:", calculateGrade(92));
console.log("");

console.log("=== Student List ===");
students.forEach((student, index) => {
    console.log(\`Student \${index + 1}: \${student}\`);
    console.log("");
});`,
    css: `/* Modern CSS Styles for Students */

/* Basic Reset */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

/* Body Styles */
body {
    font-family: 'Arial', sans-serif;
    line-height: 1.6;
    color: #333;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
    padding: 20px;
}

/* Container */
.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

/* Card Component */
.card {
    background: white;
    border-radius: 15px;
    padding: 30px;
    margin: 20px 0;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    transition: transform 0.3s, box-shadow 0.3s;
}

.card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.2);
}

/* Buttons */
.btn {
    display: inline-block;
    padding: 12px 30px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    text-decoration: none;
    border-radius: 25px;
    border: none;
    cursor: pointer;
    font-size: 16px;
    transition: all 0.3s;
}

.btn:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
}

/* Navigation */
.navbar {
    background: rgba(255,255,255,0.95);
    backdrop-filter: blur(10px);
    padding: 20px;
    border-radius: 10px;
    margin-bottom: 30px;
}

.nav-links {
    list-style: none;
    display: flex;
    gap: 20px;
}

.nav-links a {
    text-decoration: none;
    color: #333;
    font-weight: bold;
    transition: color 0.3s;
}

.nav-links a:hover {
    color: #667eea;
}

/* Grid System */
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
    margin: 30px 0;
}`,

    python: `# Python Programming for Students

# Basic Calculator
def calculator():
    print("=== Simple Calculator ===")
    try:
        num1 = float(input("Enter first number: "))
        operator = input("Enter operator (+, -, *, /): ")
        num2 = float(input("Enter second number: "))
        
        if operator == '+':
            result = num1 + num2
        elif operator == '-':
            result = num1 - num2
        elif operator == '*':
            result = num1 * num2
        elif operator == '/':
            if num2 == 0:
                return "Error: Cannot divide by zero!"
            result = num1 / num2
        else:
            return "Error: Invalid operator!"
            
        return f"Result: {result}"
    except ValueError:
        return "Error: Please enter valid numbers!"

# Grade Calculator
def calculate_grade(score):
    if score >= 90:
        return 'A'
    elif score >= 80:
        return 'B'
    elif score >= 70:
        return 'C'
    elif score >= 60:
        return 'D'
    else:
        return 'F'

# Multiplication Table
def multiplication_table(number, limit=10):
    print(f"Multiplication Table for {number}:")
    for i in range(1, limit + 1):
        print(f"{number} × {i} = {number * i}")

# Simple Quiz
def simple_quiz():
    questions = [
        {
            "question": "What is 5 + 3?",
            "answer": "8"
        },
        {
            "question": "What is the capital of France?",
            "answer": "Paris"
        },
        {
            "question": "How many sides does a triangle have?",
            "answer": "3"
        }
    ]
    
    score = 0
    print("Welcome to the Quiz!")
    print("Answer the following questions:\\n")
    
    for i, q in enumerate(questions, 1):
        user_answer = input(f"Q{i}: {q['question']} ")
        if user_answer.strip().lower() == q['answer'].lower():
            print("Correct!")
            score += 1
        else:
            print(f"Wrong! The correct answer is: {q['answer']}")
    
    print(f"\\nYour final score: {score}/{len(questions)}")

# Example usage
if __name__ == "__main__":
    # Test the functions
    print("1. Calculator:")
    print(calculator())
    
    print("\\n2. Grade Calculator:")
    print(f"Score 85: Grade {calculate_grade(85)}")
    print(f"Score 92: Grade {calculate_grade(92)}")
    
    print("\\n3. Multiplication Table:")
    multiplication_table(5)
    
    print("\\n4. Quiz Game:")
    # simple_quiz()  # Uncomment to play`,
  };

  // Initialize with HTML code
  useEffect(() => {
    setCode(defaultCodes.html);
  }, []);

  // Handle language change
  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
    setCode(defaultCodes[newLanguage]);
    setOutput("");
  };

  const handleRunCode = () => {
    setOutput("");

    try {
      if (language === "html") {
        // For HTML, render directly in an iframe to prevent CSS conflicts
        const iframeContent = `
          <!DOCTYPE html>
          <html>
          <head>
              <base target="_top">
              <style>
                  body { 
                      margin: 0; 
                      padding: 20px;
                      min-height: 100vh;
                  }
              </style>
          </head>
          <body>${code}</body>
          </html>`;

        const iframeSrc = `data:text/html;charset=utf-8,${encodeURIComponent(
          iframeContent
        )}`;
        setOutput(
          `<iframe src="${iframeSrc}" style="width: 100%; height: 100%; border: none;"></iframe>`
        );
      } else if (language === "javascript") {
        // For JavaScript, capture console output
        const originalConsoleLog = console.log;
        let logs = [];

        console.log = (...args) => {
          logs.push(args.join(" "));
        };

        // Execute JavaScript safely
        let result;
        try {
          result = eval(code);
        } catch (e) {
          result = e.message;
        }

        console.log = originalConsoleLog;

        let outputContent = "";
        if (logs.length > 0) {
          outputContent = logs.join("\n");
        }
        if (result !== undefined) {
          outputContent +=
            (outputContent ? "\n" : "") + "Result: " + String(result);
        }

        setOutput(
          outputContent || "Code executed successfully! No output generated."
        );
      } else if (language === "css") {
        // For CSS, show a preview with HTML structure
        const htmlPreview = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { 
            margin: 0; 
            padding: 20px;
            font-family: Arial, sans-serif;
        }
        ${code}
    </style>
</head>
<body>
    <div class="preview-container">
        <h1>CSS Preview</h1>
        <div class="card">
            <h2>Styled Card</h2>
            <p>This card demonstrates your CSS styles</p>
            <button class="btn">Sample Button</button>
        </div>
        <div class="grid">
            <div class="card">Grid Item 1</div>
            <div class="card">Grid Item 2</div>
            <div class="card">Grid Item 3</div>
        </div>
    </div>
</body>
</html>`;
        const iframeSrc = `data:text/html;charset=utf-8,${encodeURIComponent(
          htmlPreview
        )}`;
        setOutput(
          `<iframe src="${iframeSrc}" style="width: 100%; height: 100%; border: none;"></iframe>`
        );
      } else if (language === "python") {
        // For Python, show formatted code with execution note
        setOutput(`<div class="python-output">
          <h3>Python Code Output</h3>
          <pre>${code}</pre>
          <div class="note">
            <strong>Note:</strong> Python code cannot be executed directly in the browser. 
            This is a preview of your code. To run Python code, use a Python interpreter.
          </div>
        </div>`);
      }
    } catch (error) {
      setOutput(`<div style="color: red; padding: 20px; font-family: monospace;">
        <strong>Error:</strong> ${error.message}
      </div>`);
    }
  };

  const handleSaveCode = () => {
    const blob = new Blob([code], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;

    const extensions = {
      html: "html",
      javascript: "js",
      python: "py",
      css: "css",
    };

    a.download = `mycode.${extensions[language] || "txt"}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImportCode = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCode(e.target.result);

        // Detect language from file extension
        const ext = file.name.split(".").pop().toLowerCase();
        if (ext === "html") setLanguage("html");
        else if (ext === "js") setLanguage("javascript");
        else if (ext === "py") setLanguage("python");
        else if (ext === "css") setLanguage("css");
      };
      reader.readAsText(file);
    };
  };

  //   const handleClearCode = () => {
  //     if (window.confirm('Are you sure you want to clear the editor?')) {
  //             setCode(defaultTemplates[language] || ''); If want to keep default Code
  //       setOutput('');
  //     }
  //   };
  const handleClearCode = () => {
    if (
      window.confirm(
        "Are you sure you want to clear the editor? This will reset to a blank template."
      )
    ) {
      setCode("");
      setOutput("");
    }
  };

  const getLanguageForMonaco = () => {
    switch (language) {
      case "html":
        return "html";
      case "javascript":
        return "javascript";
      case "python":
        return "python";
      case "css":
        return "css";
      default:
        return "html";
    }
  };

  return (
    <div className="code-editor-container">
      {/* Header with Controls */}
      <div className="editor-header">
        <div className="language-tabs">
          <button
            className={`tab-btn ${language === "html" ? "active" : ""}`}
            onClick={() => handleLanguageChange("html")}
          >
            HTML
          </button>
          <button
            className={`tab-btn ${language === "javascript" ? "active" : ""}`}
            onClick={() => handleLanguageChange("javascript")}
          >
            JavaScript
          </button>
          <button
            className={`tab-btn ${language === "css" ? "active" : ""}`}
            onClick={() => handleLanguageChange("css")}
          >
            CSS
          </button>
          {/* <button
            className={`tab-btn ${language === 'python' ? 'active' : ''}`}
            onClick={() => handleLanguageChange('python')}
          >
            Python
          </button> */}
        </div>

        <div className="control-buttons">
          <button className="btn btn-run" onClick={handleRunCode}>
            <span>▶</span> Run Code
          </button>
          <button className="btn" onClick={handleSaveCode}>
            <span>💾</span> Save Code
          </button>
          <button className="btn" onClick={() => fileInputRef.current?.click()}>
            <span>📂</span> Import Code
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImportCode}
            accept=".html,.js,.py,.css,.txt"
            style={{ display: "none" }}
          />
          <button className="btn btn-clear" onClick={handleClearCode}>
            <span>🗑️</span> Clear
          </button>
        </div>
      </div>

      {/* Two Column Layout */}
      <div className="editor-preview-container">
        {/* Left Column - Editor */}
        <div className="editor-column">
          <div className="section-header">
            <h3>Code Editor - {language.toUpperCase()}</h3>
          </div>
          <div className="editor-wrapper">
            <Editor
              height="100%"
              language={getLanguageForMonaco()}
              value={code}
              theme="vs-dark"
              onChange={(value) => setCode(value || "")}
              options={{
                selectOnLineNumbers: true,
                roundedSelection: false,
                readOnly: false,
                cursorStyle: "line",
                automaticLayout: true,
                fontSize: 14,
                lineHeight: 1.5,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                wordWrap: "on",
              }}
            />
          </div>
        </div>

        {/* Right Column - Preview/Output */}
        <div className="preview-column">
          <div className="section-header">
            <h3>Output</h3>
          </div>
          <div className="output-wrapper">
            <div
              className="output-preview"
              dangerouslySetInnerHTML={{ __html: output }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
