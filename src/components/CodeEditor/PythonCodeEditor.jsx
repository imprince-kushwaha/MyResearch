// import React, { useState, useEffect, useRef } from 'react';
// const PythonCodeEditor = () => {
//   const [input, setInput] = useState('');
//   const [output, setOutput] = useState(['Click "Initialize Python" to start']);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isReady, setIsReady] = useState(false);
//   const pyodideRef = useRef(null);

//   // Load Pyodide script dynamically
//   useEffect(() => {
//     const loadPyodideScript = () => {
//       if (window.loadPyodide) return; // Already loaded

//       return new Promise((resolve, reject) => {
//         const script = document.createElement('script');
//         script.src = 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js';
//         script.onload = resolve;
//         script.onerror = reject;
//         document.head.appendChild(script);
//       });
//     };

//     // Pre-load the script when component mounts
//     loadPyodideScript().catch(() => {
//       setOutput(prev => [...prev, '⚠️ Pyodide script will load when you click Initialize']);
//     });
//   }, []);

//   const initializePython = async () => {
//     if (pyodideRef.current) return;

//     setIsLoading(true);
//     setOutput(prev => [...prev, '🚀 Downloading Python runtime...']);

//     try {
//       // Ensure Pyodide script is loaded
//       if (!window.loadPyodide) {
//         setOutput(prev => [...prev, '📦 Loading Pyodide script...']);
//         const script = document.createElement('script');
//         script.src = 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js';
//         await new Promise((resolve, reject) => {
//           script.onload = resolve;
//           script.onerror = reject;
//           document.head.appendChild(script);
//         });
//       }

//       // Load Pyodide
//       setOutput(prev => [...prev, '⚙️ Initializing Python environment...']);
//       const pyodide = await window.loadPyodide({
//         indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/',
//       });

//       // Redirect Python's stdout to our output
//       pyodide.runPython(`
//         import sys
//         from js import console
//         class OutputStream:
//             def write(self, text):
//                 if text != '\\n':
//                     console.log("PYTHON_OUTPUT:" + text)
//             def flush(self):
//                 pass
//         sys.stdout = OutputStream()
//         sys.stderr = OutputStream()
//       `);

//       // Capture console logs from Pyodide
//       const originalConsoleLog = console.log;
//       console.log = (...args) => {
//         originalConsoleLog.apply(console, args);
//         if (args[0] && typeof args[0] === 'string' && args[0].startsWith('PYTHON_OUTPUT:')) {
//           const outputText = args[0].replace('PYTHON_OUTPUT:', '');
//           setOutput(prev => [...prev, outputText]);
//         }
//       };

//       pyodideRef.current = pyodide;
//       setIsLoading(false);
//       setIsReady(true);
//       setOutput(prev => [...prev, '✅ Python initialized successfully!', 'You can now run Python code.']);
//     } catch (error) {
//       setOutput(prev => [...prev, `❌ Failed to initialize: ${error.message}`]);
//       setIsLoading(false);
//     }
//   };

//   const runCode = async () => {
//     if (!input.trim() || !pyodideRef.current) return;

//     // Add input to output
//     setOutput(prev => [...prev, `>>> ${input}`]);

//     try {
//       // Execute Python code
//       const result = await pyodideRef.current.runPythonAsync(input);

//       // Add result to output if not undefined
//       if (result !== undefined) {
//         setOutput(prev => [...prev, `${result}`]);
//       }
//     } catch (error) {
//       setOutput(prev => [...prev, `❌ Error: ${error.message}`]);
//     }
//   };

//   const loadExample = (exampleType = 'basic') => {
//     const examples = {
//       basic: `# Basic Python example
// print("Hello from Python!")
// 2 + 2
// "Python is working! 🎉"`,

//       math: `# Math operations
// import math

// def circle_area(radius):
//     return math.pi * radius ** 2

// def fibonacci(n):
//     if n <= 1:
//         return n
//     else:
//         return fibonacci(n-1) + fibonacci(n-2)

// # Test the functions
// print(f"Circle area (r=5): {circle_area(5):.2f}")
// print(f"Fibonacci(10): {fibonacci(10)}")
// math.sqrt(64)`,

//       data: `# Data manipulation
// numbers = [23, 45, 12, 67, 89, 34, 56]

// # List operations
// print(f"Numbers: {numbers}")
// print(f"Sum: {sum(numbers)}")
// print(f"Average: {sum(numbers)/len(numbers):.2f}")
// print(f"Max: {max(numbers)}")
// print(f"Min: {min(numbers)}")

// # List comprehension
// squared = [x**2 for x in numbers]
// print(f"Squared: {squared}")`,

//       string: `# String operations
// text = "Hello World! This is Python in React."

// print(f"Original: {text}")
// print(f"Uppercase: {text.upper()}")
// print(f"Lowercase: {text.lower()}")
// print(f"Word count: {len(text.split())}")
// print(f"Reversed: {text[::-1]}")

// # String methods
// if text.startswith("Hello"):
//     print("String starts with 'Hello'")

// if "Python" in text:
//     print("String contains 'Python'")`
//     };

//     setInput(examples[exampleType]);
//   };

//   const clearOutput = () => {
//     setOutput(isReady ? ['Python ready. Enter code above.'] : ['Click "Initialize Python" to start']);
//   };

//   const clearAll = () => {
//     setInput('');
//     clearOutput();
//   };

//   return (
//     <div style={{
//       padding: '20px',
//       fontFamily: 'Arial, sans-serif',
//       maxWidth: '900px',
//       margin: '0 auto',
//       background: '#f8f9fa',
//       minHeight: '100vh'
//     }}>
//       <h1 style={{
//         textAlign: 'center',
//         color: '#2c3e50',
//         marginBottom: '10px'
//       }}>
//         Python Code Editor
//       </h1>
//       <p style={{
//         textAlign: 'center',
//         color: '#7f8c8d',
//         marginBottom: '30px'
//       }}>
//         Run Python code directly in your browser using Pyodide
//       </p>

//       {/* Initialization Section */}
//       {!isReady && (
//         <div style={{
//           textAlign: 'center',
//           marginBottom: '30px',
//           padding: '30px',
//           background: 'white',
//           borderRadius: '10px',
//           boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
//         }}>
//           <h2>🚀 Initialize Python</h2>
//           <p>Click the button below to load Python in your browser.</p>
//           <p style={{ fontSize: '14px', color: '#666' }}>
//             This will download ~10MB. First load may take a minute.
//           </p>
//           <button
//             onClick={initializePython}
//             disabled={isLoading}
//             style={{
//               padding: '15px 30px',
//               background: isLoading ? '#95a5a6' : '#3498db',
//               color: 'white',
//               border: 'none',
//               borderRadius: '8px',
//               fontSize: '18px',
//               fontWeight: 'bold',
//               cursor: isLoading ? 'not-allowed' : 'pointer',
//               marginTop: '15px'
//             }}
//           >
//             {isLoading ? '⏳ Downloading...' : 'Initialize Python'}
//           </button>
//           {!isLoading && (
//             <div style={{ marginTop: '15px', fontSize: '12px', color: '#666' }}>
//               <p>Note: This will load Pyodide from CDN</p>
//             </div>
//           )}
//         </div>
//       )}

//       {/* Main Editor Section */}
//       {isReady && (
//         <div style={{
//           background: 'white',
//           borderRadius: '10px',
//           padding: '25px',
//           boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
//           marginBottom: '20px'
//         }}>
//           {/* Example Buttons */}
//           <div style={{ marginBottom: '20px' }}>
//             <h3 style={{ marginBottom: '10px' }}>Quick Examples:</h3>
//             <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
//               <button
//                 onClick={() => loadExample('basic')}
//                 style={{
//                   padding: '8px 15px',
//                   background: '#3498db',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '5px',
//                   fontSize: '14px'
//                 }}
//               >
//                 Basic
//               </button>
//               <button
//                 onClick={() => loadExample('math')}
//                 style={{
//                   padding: '8px 15px',
//                   background: '#9b59b6',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '5px',
//                   fontSize: '14px'
//                 }}
//               >
//                 Math
//               </button>
//               <button
//                 onClick={() => loadExample('data')}
//                 style={{
//                   padding: '8px 15px',
//                   background: '#e74c3c',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '5px',
//                   fontSize: '14px'
//                 }}
//               >
//                 Data
//               </button>
//               <button
//                 onClick={() => loadExample('string')}
//                 style={{
//                   padding: '8px 15px',
//                   background: '#f39c12',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '5px',
//                   fontSize: '14px'
//                 }}
//               >
//                 Strings
//               </button>
//             </div>
//           </div>

//           {/* Code Editor */}
//           <div style={{ marginBottom: '15px' }}>
//             <label style={{
//               display: 'block',
//               marginBottom: '8px',
//               fontWeight: 'bold',
//               color: '#2c3e50'
//             }}>
//               Python Code:
//             </label>
//             <textarea
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Enter your Python code here..."
//               rows={12}
//               style={{
//                 width: '100%',
//                 padding: '15px',
//                 fontFamily: '"Fira Code", "Courier New", monospace',
//                 border: '2px solid #bdc3c7',
//                 borderRadius: '8px',
//                 fontSize: '14px',
//                 lineHeight: '1.5',
//                 resize: 'vertical',
//                 outline: 'none'
//               }}
//               onFocus={(e) => e.target.style.borderColor = '#3498db'}
//               onBlur={(e) => e.target.style.borderColor = '#bdc3c7'}
//             />
//           </div>

//           {/* Action Buttons */}
//           <div style={{
//             display: 'flex',
//             gap: '10px',
//             marginBottom: '20px',
//             flexWrap: 'wrap'
//           }}>
//             <button
//               onClick={runCode}
//               disabled={!input.trim()}
//               style={{
//                 flex: 1,
//                 padding: '15px',
//                 background: !input.trim() ? '#95a5a6' : '#27ae60',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 fontSize: '16px',
//                 fontWeight: 'bold',
//                 cursor: !input.trim() ? 'not-allowed' : 'pointer',
//                 minWidth: '150px'
//               }}
//             >
//               Run Code ▶
//             </button>
//             <button
//               onClick={clearAll}
//               style={{
//                 padding: '15px 20px',
//                 background: '#e74c3c',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 fontSize: '14px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer'
//               }}
//             >
//               Clear All
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Output Section */}
//       <div style={{
//         background: 'white',
//         borderRadius: '10px',
//         padding: '25px',
//         boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
//       }}>
//         <div style={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           marginBottom: '15px'
//         }}>
//           <label style={{
//             fontWeight: 'bold',
//             fontSize: '18px',
//             color: '#2c3e50'
//           }}>
//             Output:
//           </label>
//           <button
//             onClick={clearOutput}
//             style={{
//               padding: '8px 15px',
//               background: '#95a5a6',
//               color: 'white',
//               border: 'none',
//               borderRadius: '5px',
//               fontSize: '14px',
//               cursor: 'pointer'
//             }}
//           >
//             Clear Output
//           </button>
//         </div>
//         <div style={{
//           background: '#2c3e50',
//           color: '#ecf0f1',
//           border: '2px solid #34495e',
//           borderRadius: '8px',
//           padding: '20px',
//           minHeight: '200px',
//           maxHeight: '500px',
//           overflowY: 'auto',
//           fontFamily: '"Fira Code", "Courier New", monospace',
//           fontSize: '14px',
//           lineHeight: '1.5'
//         }}>
//           {output.map((line, index) => (
//             <div
//               key={index}
//               style={{
//                 marginBottom: '8px',
//                 padding: '4px 0',
//                 borderBottom: '1px solid #34495e',
//                 whiteSpace: 'pre-wrap',
//                 wordBreak: 'break-word'
//               }}
//             >
//               {line.startsWith('>>>') ? (
//                 <span style={{ color: '#3498db', fontWeight: 'bold' }}>{line}</span>
//               ) : line.startsWith('❌') ? (
//                 <span style={{ color: '#e74c3c' }}>{line}</span>
//               ) : line.startsWith('🚀') || line.startsWith('✅') || line.startsWith('📦') || line.startsWith('⚙️') ? (
//                 <span style={{ color: '#2ecc71' }}>{line}</span>
//               ) : (
//                 line
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Features Section */}
//       {isReady && (
//         <div style={{
//           marginTop: '20px',
//           padding: '20px',
//           background: 'white',
//           borderRadius: '10px',
//           boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
//         }}>
//           <h3>✨ Features:</h3>
//           <ul style={{ paddingLeft: '20px', color: '#555' }}>
//             <li>Full Python 3.10 support</li>
//             <li>Math, statistics, and random modules included</li>
//             <li>Run complex algorithms and calculations</li>
//             <li>No server required - runs entirely in your browser</li>
//             <li>Persistent between page refreshes (once loaded)</li>
//             <li>Print output captured in the editor (not just console)</li>
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };
// export default PythonCodeEditor;

// Auto Pyodide Loading and auto code runs as we type

// import React, { useState, useEffect, useRef } from 'react';
// const PythonCodeEditor = () => {
//   const [input, setInput] = useState('');
//   const [output, setOutput] = useState(['🚀 Initializing Python environment...']);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isReady, setIsReady] = useState(false);
//   const pyodideRef = useRef(null);

//   // Auto-load Pyodide on component mount
//   useEffect(() => {
//     const initializePython = async () => {
//       try {
//         // Ensure Pyodide script is loaded
//         if (!window.loadPyodide) {
//           setOutput(prev => [...prev, '📦 Loading Pyodide script...']);
//           const script = document.createElement('script');
//           script.src = 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js';
//           await new Promise((resolve, reject) => {
//             script.onload = resolve;
//             script.onerror = reject;
//             document.head.appendChild(script);
//           });
//         }

//         // Load Pyodide
//         setOutput(prev => [...prev, '⚙️ Downloading Python runtime...']);
//         const pyodide = await window.loadPyodide({
//           indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/',
//         });

//         // Redirect Python's stdout to our output
//         pyodide.runPython(`
//           import sys
//           from js import console
//           class OutputStream:
//               def write(self, text):
//                   if text != '\\n':
//                       console.log("PYTHON_OUTPUT:" + text)
//               def flush(self):
//                   pass
//           sys.stdout = OutputStream()
//           sys.stderr = OutputStream()
//         `);

//         // Capture console logs from Pyodide
//         const originalConsoleLog = console.log;
//         console.log = (...args) => {
//           originalConsoleLog.apply(console, args);
//           if (args[0] && typeof args[0] === 'string' && args[0].startsWith('PYTHON_OUTPUT:')) {
//             const outputText = args[0].replace('PYTHON_OUTPUT:', '');
//             setOutput(prev => [...prev, outputText]);
//           }
//         };

//         pyodideRef.current = pyodide;
//         setIsLoading(false);
//         setIsReady(true);
//         setOutput(prev => [...prev, '✅ Python ready! Load an example or write your own code.']);
//       } catch (error) {
//         setOutput(prev => [...prev, `❌ Failed to initialize: ${error.message}`]);
//         setIsLoading(false);
//       }
//     };

//     initializePython();
//   }, []);

//   const runCode = async () => {
//     if (!input.trim() || !pyodideRef.current) return;

//     try {
//       // Execute Python code - don't show the input in output
//       const result = await pyodideRef.current.runPythonAsync(input);

//       // Add result to output if not undefined
//       if (result !== undefined) {
//         setOutput(prev => [...prev, `${result}`]);
//       }
//     } catch (error) {
//       setOutput(prev => [...prev, `❌ Error: ${error.message}`]);
//     }
//   };

//   const loadExample = (exampleType = 'basic') => {
//     const examples = {
//       basic: `# Basic Python example
// print("Hello from Python!")
// 2 + 2
// "Python is working! 🎉"`,

//       math: `# Math operations
// import math

// def circle_area(radius):
//     return math.pi * radius ** 2

// def fibonacci(n):
//     if n <= 1:
//         return n
//     else:
//         return fibonacci(n-1) + fibonacci(n-2)

// # Test the functions
// print(f"Circle area (r=5): {circle_area(5):.2f}")
// print(f"Fibonacci(10): {fibonacci(10)}")
// math.sqrt(64)`,

//       data: `# Data manipulation
// numbers = [23, 45, 12, 67, 89, 34, 56]

// # List operations
// print(f"Numbers: {numbers}")
// print(f"Sum: {sum(numbers)}")
// print(f"Average: {sum(numbers)/len(numbers):.2f}")
// print(f"Max: {max(numbers)}")
// print(f"Min: {min(numbers)}")

// # List comprehension
// squared = [x**2 for x in numbers]
// print(f"Squared: {squared}")`,

//       string: `# String operations
// text = "Hello World! This is Python in React."

// print(f"Original: {text}")
// print(f"Uppercase: {text.upper()}")
// print(f"Lowercase: {text.lower()}")
// print(f"Word count: {len(text.split())}")
// print(f"Reversed: {text[::-1]}")

// # String methods
// if text.startswith("Hello"):
//     print("String starts with 'Hello'")

// if "Python" in text:
//     print("String contains 'Python'")`
//     };

//     setInput(examples[exampleType]);
//     // Auto-run the example after loading
//     setTimeout(() => runCode(), 100);
//   };

//   const clearOutput = () => {
//     setOutput(isReady ? ['✅ Python ready! Load an example or write your own code.'] : ['🚀 Initializing Python environment...']);
//   };

//   const clearAll = () => {
//     setInput('');
//     clearOutput();
//   };

//   // Auto-run code when input changes (for manual typing)
//   useEffect(() => {
//     if (input.trim() && isReady && !input.includes('# Basic Python example')) {
//       const timer = setTimeout(() => {
//         runCode();
//       }, 1000); // Debounce 1 second

//       return () => clearTimeout(timer);
//     }
//   }, [input]);

//   return (
//     <div style={{
//       padding: '20px',
//       fontFamily: 'Arial, sans-serif',
//       maxWidth: '900px',
//       margin: '0 auto',
//       background: '#f8f9fa',
//       minHeight: '100vh'
//     }}>
//       <h1 style={{
//         textAlign: 'center',
//         color: '#2c3e50',
//         marginBottom: '10px'
//       }}>
//         Python Code Editor
//       </h1>
//       <p style={{
//         textAlign: 'center',
//         color: '#7f8c8d',
//         marginBottom: '30px'
//       }}>
//         Run Python code directly in your browser using Pyodide
//       </p>

//       {/* Loading Indicator */}
//       {isLoading && (
//         <div style={{
//           textAlign: 'center',
//           marginBottom: '30px',
//           padding: '30px',
//           background: 'white',
//           borderRadius: '10px',
//           boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
//         }}>
//           <h2>🚀 Initializing Python...</h2>
//           <p>Downloading Python runtime (~10MB). This may take a minute.</p>
//           <div style={{
//             width: '100%',
//             height: '8px',
//             background: '#ecf0f1',
//             borderRadius: '4px',
//             marginTop: '20px',
//             overflow: 'hidden'
//           }}>
//             <div style={{
//               width: '100%',
//               height: '100%',
//               background: 'linear-gradient(90deg, #3498db, #2ecc71)',
//               animation: 'loading 2s infinite ease-in-out',
//               borderRadius: '4px'
//             }}></div>
//           </div>
//           <style>
//             {`
//               @keyframes loading {
//                 0% { transform: translateX(-100%); }
//                 50% { transform: translateX(0%); }
//                 100% { transform: translateX(100%); }
//               }
//             `}
//           </style>
//         </div>
//       )}

//       {/* Main Editor Section */}
//       {isReady && (
//         <div style={{
//           background: 'white',
//           borderRadius: '10px',
//           padding: '25px',
//           boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
//           marginBottom: '20px'
//         }}>
//           {/* Example Buttons */}
//           <div style={{ marginBottom: '20px' }}>
//             <h3 style={{ marginBottom: '10px', color: '#2c3e50' }}>Quick Examples:</h3>
//             <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
//               <button
//                 onClick={() => loadExample('basic')}
//                 style={{
//                   padding: '10px 20px',
//                   background: '#3498db',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '6px',
//                   fontSize: '14px',
//                   fontWeight: 'bold',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//                 onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//               >
//                 🚀 Basic Example
//               </button>
//               <button
//                 onClick={() => loadExample('math')}
//                 style={{
//                   padding: '10px 20px',
//                   background: '#9b59b6',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '6px',
//                   fontSize: '14px',
//                   fontWeight: 'bold',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//                 onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//               >
//                 📊 Math Operations
//               </button>
//               <button
//                 onClick={() => loadExample('data')}
//                 style={{
//                   padding: '10px 20px',
//                   background: '#e74c3c',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '6px',
//                   fontSize: '14px',
//                   fontWeight: 'bold',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//                 onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//               >
//                 📈 Data Analysis
//               </button>
//               <button
//                 onClick={() => loadExample('string')}
//                 style={{
//                   padding: '10px 20px',
//                   background: '#f39c12',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '6px',
//                   fontSize: '14px',
//                   fontWeight: 'bold',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//                 onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//               >
//                 🔤 String Operations
//               </button>
//             </div>
//           </div>

//           {/* Code Editor */}
//           <div style={{ marginBottom: '15px' }}>
//             <label style={{
//               display: 'block',
//               marginBottom: '8px',
//               fontWeight: 'bold',
//               color: '#2c3e50'
//             }}>
//               Write Python Code:
//             </label>
//             <textarea
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Type your Python code here... (runs automatically)"
//               rows={8}
//               style={{
//                 width: '100%',
//                 padding: '15px',
//                 fontFamily: '"Fira Code", "Courier New", monospace',
//                 border: '2px solid #bdc3c7',
//                 borderRadius: '8px',
//                 fontSize: '14px',
//                 lineHeight: '1.5',
//                 resize: 'vertical',
//                 outline: 'none',
//                 transition: 'border-color 0.2s ease'
//               }}
//               onFocus={(e) => e.target.style.borderColor = '#3498db'}
//               onBlur={(e) => e.target.style.borderColor = '#bdc3c7'}
//             />
//             <div style={{ fontSize: '12px', color: '#7f8c8d', marginTop: '5px' }}>
//               Code runs automatically when you stop typing
//             </div>
//           </div>

//           {/* Action Buttons */}
//           <div style={{
//             display: 'flex',
//             gap: '10px',
//             marginBottom: '10px',
//             flexWrap: 'wrap'
//           }}>
//             <button
//               onClick={clearAll}
//               style={{
//                 padding: '12px 20px',
//                 background: '#e74c3c',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '6px',
//                 fontSize: '14px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer',
//                 transition: 'all 0.2s ease'
//               }}
//               onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//               onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//             >
//               🗑️ Clear All
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Output Section */}
//       <div style={{
//         background: 'white',
//         borderRadius: '10px',
//         padding: '25px',
//         boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
//       }}>
//         <div style={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           marginBottom: '15px'
//         }}>
//           <label style={{
//             fontWeight: 'bold',
//             fontSize: '18px',
//             color: '#2c3e50'
//           }}>
//             Output:
//           </label>
//           <button
//             onClick={clearOutput}
//             style={{
//               padding: '8px 15px',
//               background: '#95a5a6',
//               color: 'white',
//               border: 'none',
//               borderRadius: '5px',
//               fontSize: '14px',
//               cursor: 'pointer',
//               transition: 'all 0.2s ease'
//             }}
//             onMouseOver={(e) => e.target.style.background = '#7f8c8d'}
//             onMouseOut={(e) => e.target.style.background = '#95a5a6'}
//           >
//             Clear Output
//           </button>
//         </div>
//         <div style={{
//           background: '#1e272e',
//           color: '#dcdde1',
//           border: '2px solid #2f3640',
//           borderRadius: '8px',
//           padding: '20px',
//           minHeight: '200px',
//           maxHeight: '500px',
//           overflowY: 'auto',
//           fontFamily: '"Fira Code", "Courier New", monospace',
//           fontSize: '14px',
//           lineHeight: '1.5'
//         }}>
//           {output.map((line, index) => (
//             <div
//               key={index}
//               style={{
//                 marginBottom: '8px',
//                 padding: '8px 12px',
//                 borderRadius: '4px',
//                 background: line.startsWith('❌') ? '#2d1b1b' :
//                            line.startsWith('🚀') || line.startsWith('✅') || line.startsWith('📦') || line.startsWith('⚙️') ? '#1b2d1b' : '#1a1e23',
//                 borderLeft: line.startsWith('❌') ? '4px solid #e74c3c' :
//                            line.startsWith('🚀') || line.startsWith('✅') || line.startsWith('📦') || line.startsWith('⚙️') ? '4px solid #2ecc71' : '4px solid #3498db',
//                 whiteSpace: 'pre-wrap',
//                 wordBreak: 'break-word'
//               }}
//             >
//               {line.startsWith('❌') ? (
//                 <span style={{ color: '#e74c3c' }}>❌ {line.replace('❌ ', '')}</span>
//               ) : line.startsWith('🚀') ? (
//                 <span style={{ color: '#3498db' }}>🚀 {line.replace('🚀 ', '')}</span>
//               ) : line.startsWith('✅') ? (
//                 <span style={{ color: '#2ecc71' }}>✅ {line.replace('✅ ', '')}</span>
//               ) : line.startsWith('📦') ? (
//                 <span style={{ color: '#9b59b6' }}>📦 {line.replace('📦 ', '')}</span>
//               ) : line.startsWith('⚙️') ? (
//                 <span style={{ color: '#f39c12' }}>⚙️ {line.replace('⚙️ ', '')}</span>
//               ) : (
//                 <span style={{ color: '#dcdde1' }}>{line}</span>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* Features Section */}
//       {isReady && (
//         <div style={{
//           marginTop: '20px',
//           padding: '20px',
//           background: 'white',
//           borderRadius: '10px',
//           boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
//         }}>
//           <h3>✨ Features:</h3>
//           <ul style={{ paddingLeft: '20px', color: '#555', lineHeight: '1.6' }}>
//             <li>✅ <strong>Auto-initialization</strong> - Python loads automatically</li>
//             <li>✅ <strong>Clean output</strong> - Only shows results, not code</li>
//             <li>✅ <strong>Live execution</strong> - Code runs as you type</li>
//             <li>✅ <strong>Full Python 3.10</strong> - Math, data structures, functions</li>
//             <li>✅ <strong>No server required</strong> - Runs entirely in your browser</li>
//           </ul>
//         </div>
//       )}
//     </div>
//   );
// };
// export default PythonCodeEditor;

// import React, { useState, useEffect, useRef } from 'react';

// const PythonCodeEditor = () => {
//   const [input, setInput] = useState('');
//   const [output, setOutput] = useState(['🚀 Initializing Python environment...']);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isReady, setIsReady] = useState(false);
//   const [isRunning, setIsRunning] = useState(false);
//   const pyodideRef = useRef(null);
//   const consoleInterceptSet = useRef(false);

//   // Set up console interception once
//   useEffect(() => {
//     if (consoleInterceptSet.current) return;

//     const originalConsoleLog = console.log;
//     console.log = (...args) => {
//       originalConsoleLog.apply(console, args);
//       if (args[0] && typeof args[0] === 'string' && args[0].startsWith('PYTHON_OUTPUT:')) {
//         const outputText = args[0].replace('PYTHON_OUTPUT:', '');
//         setOutput(prev => [...prev, outputText]);
//       }
//     };

//     consoleInterceptSet.current = true;

//     // Cleanup on unmount
//     return () => {
//       console.log = originalConsoleLog;
//     };
//   }, []);

//   // Auto-load Pyodide on component mount
//   useEffect(() => {
//     const initializePython = async () => {
//       try {
//         // Ensure Pyodide script is loaded
//         if (!window.loadPyodide) {
//           setOutput(prev => [...prev, '📦 Loading Pyodide script...']);
//           const script = document.createElement('script');
//           script.src = 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js';
//           await new Promise((resolve, reject) => {
//             script.onload = resolve;
//             script.onerror = reject;
//             document.head.appendChild(script);
//           });
//         }

//         // Load Pyodide
//         setOutput(prev => [...prev, '⚙️ Downloading Python runtime...']);
//         const pyodide = await window.loadPyodide({
//           indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/',
//         });

//         // Redirect Python's stdout to our output (ONLY ONCE)
//         pyodide.runPython(`
//           import sys
//           from js import console
//           class OutputStream:
//               def write(self, text):
//                   if text != '\\n':
//                       console.log("PYTHON_OUTPUT:" + text)
//               def flush(self):
//                   pass
//           sys.stdout = OutputStream()
//           sys.stderr = OutputStream()
//         `);

//         pyodideRef.current = pyodide;
//         setIsLoading(false);
//         setIsReady(true);
//         setOutput(['✅ Python ready! Write your code and click "Run Code".']);
//       } catch (error) {
//         setOutput(prev => [...prev, `❌ Failed to initialize: ${error.message}`]);
//         setIsLoading(false);
//       }
//     };

//     initializePython();
//   }, []);

//   const runCode = async () => {
//     if (!input.trim() || !pyodideRef.current) return;

//     setIsRunning(true);

//     try {
//       // Clear previous output and show running state
//       setOutput(['🔄 Running code...']);

//       // Execute Python code
//       const result = await pyodideRef.current.runPythonAsync(input);

//       // Add result to output if not undefined
//       if (result !== undefined) {
//         setOutput(prev => [...prev, `${result}`]);
//       }

//       // If no output was generated by print statements, show completion message
//       if (output.length <= 1 && result === undefined) {
//         setOutput(prev => [...prev, '✅ Code executed successfully']);
//       }
//     } catch (error) {
//       setOutput(prev => [...prev, `❌ Error: ${error.message}`]);
//     } finally {
//       setIsRunning(false);
//     }
//   };

//   // ... rest of your component code (loadExample, clearOutput, clearAll, JSX) remains the same
//   const loadExample = (exampleType = 'basic') => {
//     const examples = {
//       basic: `# Basic Python example
// print("Hello from Python!")
// 2 + 2
// "Python is working! 🎉"`,

//       math: `# Math operations
// import math

// def circle_area(radius):
//     return math.pi * radius ** 2

// def fibonacci(n):
//     if n <= 1:
//         return n
//     else:
//         return fibonacci(n-1) + fibonacci(n-2)

// # Test the functions
// print(f"Circle area (r=5): {circle_area(5):.2f}")
// print(f"Fibonacci(10): {fibonacci(10)}")
// math.sqrt(64)`,

//       data: `# Data manipulation
// numbers = [23, 45, 12, 67, 89, 34, 56]

// # List operations
// print(f"Numbers: {numbers}")
// print(f"Sum: {sum(numbers)}")
// print(f"Average: {sum(numbers)/len(numbers):.2f}")
// print(f"Max: {max(numbers)}")
// print(f"Min: {min(numbers)}")

// # List comprehension
// squared = [x**2 for x in numbers]
// print(f"Squared: {squared}")`,

//       string: `# String operations
// text = "Hello World! This is Python in React."

// print(f"Original: {text}")
// print(f"Uppercase: {text.upper()}")
// print(f"Lowercase: {text.lower()}")
// print(f"Word count: {len(text.split())}")
// print(f"Reversed: {text[::-1]}")

// # String methods
// if text.startswith("Hello"):
//     print("String starts with 'Hello'")

// if "Python" in text:
//     print("String contains 'Python'")`
//     };

//     setInput(examples[exampleType]);
//     // Don't auto-run, just load the example
//   };

//   const clearOutput = () => {
//     setOutput(isReady ? ['✅ Python ready! Write your code and click "Run Code".'] : ['🚀 Initializing Python environment...']);
//   };

//   const clearAll = () => {
//     setInput('');
//     clearOutput();
//   };

//   return (
//     <div style={{
//       padding: '20px',
//       fontFamily: 'Arial, sans-serif',
//       maxWidth: '900px',
//       margin: '0 auto',
//       background: '#f8f9fa',
//       minHeight: '100vh'
//     }}>
//       {/* Loading Indicator */}
//       {isLoading && (
//         <div style={{
//           textAlign: 'center',
//           marginBottom: '30px',
//           padding: '30px',
//           background: 'white',
//           borderRadius: '10px',
//           boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
//         }}>
//           <h2>🚀 Initializing Python...</h2>
//           <p>Downloading Python runtime (~10MB). This may take a minute.</p>
//           <div style={{
//             width: '100%',
//             height: '8px',
//             background: '#ecf0f1',
//             borderRadius: '4px',
//             marginTop: '20px',
//             overflow: 'hidden'
//           }}>
//             <div style={{
//               width: '100%',
//               height: '100%',
//               background: 'linear-gradient(90deg, #3498db, #2ecc71)',
//               animation: 'loading 2s infinite ease-in-out',
//               borderRadius: '4px'
//             }}></div>
//           </div>
//           <style>
//             {`
//               @keyframes loading {
//                 0% { transform: translateX(-100%); }
//                 50% { transform: translateX(0%); }
//                 100% { transform: translateX(100%); }
//               }
//             `}
//           </style>
//         </div>
//       )}

//       {/* Main Editor Section */}
//       {isReady && (
//         <div style={{
//           background: 'white',
//           borderRadius: '10px',
//           padding: '25px',
//           boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
//           marginBottom: '20px'
//         }}>
//           {/* Example Buttons */}
//           <div style={{ marginBottom: '20px' }}>
//             <h3 style={{ marginBottom: '10px', color: '#2c3e50' }}>Quick Examples:</h3>
//             <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
//               <button
//                 onClick={() => loadExample('basic')}
//                 style={{
//                   padding: '10px 20px',
//                   background: '#3498db',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '6px',
//                   fontSize: '14px',
//                   fontWeight: 'bold',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//                 onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//               >
//                 🚀 Basic Example
//               </button>
//               <button
//                 onClick={() => loadExample('math')}
//                 style={{
//                   padding: '10px 20px',
//                   background: '#9b59b6',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '6px',
//                   fontSize: '14px',
//                   fontWeight: 'bold',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//                 onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//               >
//                 📊 Math Operations
//               </button>
//               <button
//                 onClick={() => loadExample('data')}
//                 style={{
//                   padding: '10px 20px',
//                   background: '#e74c3c',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '6px',
//                   fontSize: '14px',
//                   fontWeight: 'bold',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//                 onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//               >
//                 📈 Data Analysis
//               </button>
//               <button
//                 onClick={() => loadExample('string')}
//                 style={{
//                   padding: '10px 20px',
//                   background: '#f39c12',
//                   color: 'white',
//                   border: 'none',
//                   borderRadius: '6px',
//                   fontSize: '14px',
//                   fontWeight: 'bold',
//                   cursor: 'pointer',
//                   transition: 'all 0.2s ease'
//                 }}
//                 onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//                 onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//               >
//                 🔤 String Operations
//               </button>
//             </div>
//           </div>

//           {/* Code Editor */}
//           <div style={{ marginBottom: '15px' }}>
//             <label style={{
//               display: 'block',
//               marginBottom: '8px',
//               fontWeight: 'bold',
//               color: '#2c3e50'
//             }}>
//               Write Python Code:
//             </label>
//             <textarea
//               value={input}
//               onChange={(e) => setInput(e.target.value)}
//               placeholder="Write your Python code here, then click 'Run Code'"
//               rows={12}
//               style={{
//                 width: '100%',
//                 padding: '15px',
//                 fontFamily: '"Fira Code", "Courier New", monospace',
//                 border: '2px solid #bdc3c7',
//                 borderRadius: '8px',
//                 fontSize: '14px',
//                 lineHeight: '1.5',
//                 resize: 'vertical',
//                 outline: 'none',
//                 transition: 'border-color 0.2s ease'
//               }}
//               onFocus={(e) => e.target.style.borderColor = '#3498db'}
//               onBlur={(e) => e.target.style.borderColor = '#bdc3c7'}
//             />
//           </div>

//           {/* Action Buttons */}
//           <div style={{
//             display: 'flex',
//             gap: '10px',
//             marginBottom: '10px',
//             flexWrap: 'wrap'
//           }}>
//             <button
//               onClick={runCode}
//               disabled={!input.trim() || isRunning}
//               style={{
//                 padding: '15px 30px',
//                 background: !input.trim() || isRunning ? '#95a5a6' : '#27ae60',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 fontSize: '16px',
//                 fontWeight: 'bold',
//                 cursor: !input.trim() || isRunning ? 'not-allowed' : 'pointer',
//                 transition: 'all 0.2s ease',
//                 flex: 1,
//                 minWidth: '150px'
//               }}
//               onMouseOver={(e) => {
//                 if (input.trim() && !isRunning) {
//                   e.target.style.transform = 'translateY(-2px)';
//                 }
//               }}
//               onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//             >
//               {isRunning ? '⚡ Running...' : '🚀 Run Code'}
//             </button>
//             <button
//               onClick={clearAll}
//               style={{
//                 padding: '15px 20px',
//                 background: '#e74c3c',
//                 color: 'white',
//                 border: 'none',
//                 borderRadius: '8px',
//                 fontSize: '14px',
//                 fontWeight: 'bold',
//                 cursor: 'pointer',
//                 transition: 'all 0.2s ease'
//               }}
//               onMouseOver={(e) => e.target.style.transform = 'translateY(-2px)'}
//               onMouseOut={(e) => e.target.style.transform = 'translateY(0)'}
//             >
//               🗑️ Clear All
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Output Section */}
//       <div style={{
//         background: 'white',
//         borderRadius: '10px',
//         padding: '25px',
//         boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
//       }}>
//         <div style={{
//           display: 'flex',
//           justifyContent: 'space-between',
//           alignItems: 'center',
//           marginBottom: '15px'
//         }}>
//           <label style={{
//             fontWeight: 'bold',
//             fontSize: '18px',
//             color: '#2c3e50'
//           }}>
//             Output:
//           </label>
//           <button
//             onClick={clearOutput}
//             style={{
//               padding: '8px 15px',
//               background: '#95a5a6',
//               color: 'white',
//               border: 'none',
//               borderRadius: '5px',
//               fontSize: '14px',
//               cursor: 'pointer',
//               transition: 'all 0.2s ease'
//             }}
//             onMouseOver={(e) => e.target.style.background = '#7f8c8d'}
//             onMouseOut={(e) => e.target.style.background = '#95a5a6'}
//           >
//             Clear Output
//           </button>
//         </div>
//         <div style={{
//           background: '#1e272e',
//           color: '#dcdde1',
//           border: '2px solid #2f3640',
//           borderRadius: '8px',
//           padding: '20px',
//           minHeight: '200px',
//           maxHeight: '500px',
//           overflowY: 'auto',
//           fontFamily: '"Fira Code", "Courier New", monospace',
//           fontSize: '14px',
//           lineHeight: '1.5'
//         }}>
//           {output.map((line, index) => (
//             <div
//               key={index}
//               style={{
//                 marginBottom: '8px',
//                 padding: '8px 12px',
//                 borderRadius: '4px',
//                 background: line.startsWith('❌') ? '#2d1b1b' :
//                            line.startsWith('🔄') ? '#1b1f2d' :
//                            line.startsWith('🚀') || line.startsWith('✅') || line.startsWith('📦') || line.startsWith('⚙️') ? '#1b2d1b' : '#1a1e23',
//                 borderLeft: line.startsWith('❌') ? '4px solid #e74c3c' :
//                            line.startsWith('🔄') ? '4px solid #3498db' :
//                            line.startsWith('🚀') || line.startsWith('✅') || line.startsWith('📦') || line.startsWith('⚙️') ? '4px solid #2ecc71' : '4px solid #3498db',
//                 whiteSpace: 'pre-wrap',
//                 wordBreak: 'break-word'
//               }}
//             >
//               {line.startsWith('❌') ? (
//                 <span style={{ color: '#e74c3c' }}>❌ {line.replace('❌ ', '')}</span>
//               ) : line.startsWith('🔄') ? (
//                 <span style={{ color: '#3498db' }}>🔄 {line.replace('🔄 ', '')}</span>
//               ) : line.startsWith('🚀') ? (
//                 <span style={{ color: '#3498db' }}>🚀 {line.replace('🚀 ', '')}</span>
//               ) : line.startsWith('✅') ? (
//                 <span style={{ color: '#2ecc71' }}>✅ {line.replace('✅ ', '')}</span>
//               ) : line.startsWith('📦') ? (
//                 <span style={{ color: '#9b59b6' }}>📦 {line.replace('📦 ', '')}</span>
//               ) : line.startsWith('⚙️') ? (
//                 <span style={{ color: '#f39c12' }}>⚙️ {line.replace('⚙️ ', '')}</span>
//               ) : (
//                 <span style={{ color: '#dcdde1' }}>{line}</span>
//               )}
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PythonCodeEditor;

//Latest
// import React, { useState, useEffect, useRef } from 'react';
// import Editor from "@monaco-editor/react";
// import './PythonCodeEditor.css';

// const PythonCodeEditor = () => {
//   const [code, setCode] = useState('');
//   const [output, setOutput] = useState(['🚀 Initializing Python environment...']);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isReady, setIsReady] = useState(false);
//   const [isRunning, setIsRunning] = useState(false);
//   const pyodideRef = useRef(null);
//   const consoleInterceptSet = useRef(false);
//   const scriptLoadedRef = useRef(false);

//   // Default Python examples
//   const defaultExamples = {
//     basic: `# Basic Python example
// print("Hello from Python!")
// 2 + 2
// "Python is working! 🎉"`,

//     math: `# Math operations
// import math

// def circle_area(radius):
//     return math.pi * radius ** 2

// def fibonacci(n):
//     if n <= 1:
//         return n
//     else:
//         return fibonacci(n-1) + fibonacci(n-2)

// # Test the functions
// print(f"Circle area (r=5): {circle_area(5):.2f}")
// print(f"Fibonacci(10): {fibonacci(10)}")
// math.sqrt(64)`,

//     data: `# Data manipulation
// numbers = [23, 45, 12, 67, 89, 34, 56]

// # List operations
// print(f"Numbers: {numbers}")
// print(f"Sum: {sum(numbers)}")
// print(f"Average: {sum(numbers)/len(numbers):.2f}")
// print(f"Max: {max(numbers)}")
// print(f"Min: {min(numbers)}")

// # List comprehension
// squared = [x**2 for x in numbers]
// print(f"Squared: {squared}")`,

//     string: `# String operations
// text = "Hello World! This is Python in React."

// print(f"Original: {text}")
// print(f"Uppercase: {text.upper()}")
// print(f"Lowercase: {text.lower()}")
// print(f"Word count: {len(text.split())}")
// print(f"Reversed: {text[::-1]}")

// # String methods
// if text.startswith("Hello"):
//     print("String starts with 'Hello'")

// if "Python" in text:
//     print("String contains 'Python'")`
//   };

//   // Initialize with basic example
//   useEffect(() => {
//     setCode(defaultExamples.basic);
//   }, []);

//   // Set up console interception once
//   useEffect(() => {
//     if (consoleInterceptSet.current) return;

//     const originalConsoleLog = console.log;
//     console.log = (...args) => {
//       originalConsoleLog.apply(console, args);
//       if (args[0] && typeof args[0] === 'string' && args[0].startsWith('PYTHON_OUTPUT:')) {
//         const outputText = args[0].replace('PYTHON_OUTPUT:', '');
//         setOutput(prev => [...prev, outputText]);
//       }
//     };

//     consoleInterceptSet.current = true;

//     return () => {
//       console.log = originalConsoleLog;
//     };
//   }, []);

//   // Load Pyodide script only once globally
//   useEffect(() => {
//     const loadPyodideScript = async () => {
//       if (window.loadPyodide || scriptLoadedRef.current) {
//         return true; // Already loaded or loading
//       }

//       scriptLoadedRef.current = true;

//       return new Promise((resolve, reject) => {
//         // Check if already loaded by another instance
//         if (window.loadPyodide) {
//           resolve(true);
//           return;
//         }

//         const script = document.createElement('script');
//         script.src = 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js';

//         script.onload = () => {
//           console.log('Pyodide script loaded successfully');
//           resolve(true);
//         };

//         script.onerror = () => {
//           console.error('Failed to load Pyodide script');
//           scriptLoadedRef.current = false;
//           reject(new Error('Failed to load Pyodide script'));
//         };

//         // Add to head only if not already present
//         if (!document.querySelector('script[src="https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js"]')) {
//           document.head.appendChild(script);
//         } else {
//           // Script already exists, wait for it to load
//           setTimeout(() => {
//             if (window.loadPyodide) {
//               resolve(true);
//             } else {
//               reject(new Error('Pyodide script exists but not loaded'));
//             }
//           }, 1000);
//         }
//       });
//     };

//     const initializePython = async () => {
//       try {
//         // Step 1: Load Pyodide script
//         setOutput(prev => [...prev, '📦 Loading Pyodide script...']);
//         await loadPyodideScript();

//         // Step 2: Check if loadPyodide is available
//         if (!window.loadPyodide) {
//           throw new Error('Pyodide not available after script load');
//         }

//         // Step 3: Initialize Pyodide
//         setOutput(prev => [...prev, '⚙️ Downloading Python runtime...']);
//         const pyodide = await window.loadPyodide({
//           indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.23.4/full/',
//         });

//         // Step 4: Set up stdout redirection
//         pyodide.runPython(`
//           import sys
//           from js import console
//           class OutputStream:
//               def write(self, text):
//                   if text != '\\n':
//                       console.log("PYTHON_OUTPUT:" + text)
//               def flush(self):
//                   pass
//           sys.stdout = OutputStream()
//           sys.stderr = OutputStream()
//         `);

//         pyodideRef.current = pyodide;
//         setIsLoading(false);
//         setIsReady(true);
//         setOutput(['✅ Python ready! Write your code and click "Run Code".']);
//       } catch (error) {
//         console.error('Python initialization failed:', error);
//         setOutput(prev => [...prev, `❌ Failed to initialize: ${error.message}`]);
//         setIsLoading(false);
//         scriptLoadedRef.current = false; // Reset on failure
//       }
//     };

//     initializePython();

//     // Cleanup on unmount
//     return () => {
//       // Don't reset scriptLoadedRef to allow reuse between mounts
//     };
//   }, []);

//   const runCode = async () => {
//     if (!code.trim() || !pyodideRef.current) return;

//     setIsRunning(true);

//     try {
//       setOutput(['🔄 Running code...']);
//       const result = await pyodideRef.current.runPythonAsync(code);

//       if (result !== undefined) {
//         setOutput(prev => [...prev, `${result}`]);
//       }

//       if (output.length <= 1 && result === undefined) {
//         setOutput(prev => [...prev, '✅ Code executed successfully']);
//       }
//     } catch (error) {
//       setOutput(prev => [...prev, `❌ Error: ${error.message}`]);
//     } finally {
//       setIsRunning(false);
//     }
//   };

//   const loadExample = (exampleType = 'basic') => {
//     setCode(defaultExamples[exampleType]);
//   };

//   const clearOutput = () => {
//     setOutput(isReady ? ['✅ Python ready! Write your code and click "Run Code".'] : ['🚀 Initializing Python environment...']);
//   };

//   const clearAll = () => {
//     setCode('');
//     clearOutput();
//   };

//   const handleSaveCode = () => {
//     const blob = new Blob([code], { type: "text/plain" });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement("a");
//     a.href = url;
//     a.download = "python_code.py";
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };

//   return (
//     <div className="python-code-editor-container">
//       {/* Header with Controls */}
//       <div className="python-editor-header">
//         <div className="python-language-tabs">
//           <button className="python-tab-btn active">
//             Python
//           </button>
//         </div>

//         <div className="python-control-buttons">
//           <button
//             className={`btn btn-run ${(!code.trim() || isRunning || !isReady) ? 'disabled' : ''}`}
//             onClick={runCode}
//             disabled={!code.trim() || isRunning || !isReady}
//           >
//             <span>▶</span> Run Code
//           </button>
//           <button className="btn" onClick={handleSaveCode}>
//             <span>💾</span> Save Code
//           </button>
//           <button className="btn btn-clear" onClick={clearAll}>
//             <span>🗑️</span> Clear
//           </button>
//         </div>
//       </div>

//       {/* Loading Indicator */}
//       {isLoading && (
//         <div className="loading-container">
//           <div className="loading-content">
//             <h2>🚀 Initializing Python...</h2>
//             <p>Downloading Python runtime (~10MB). This may take a minute.</p>
//             <div className="loading-bar">
//               <div className="loading-progress"></div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Two Column Layout */}
//       {isReady && (
//         <div className="editor-preview-container">
//           {/* Left Column - Editor */}
//           <div className="editor-column">
//             <div className="python-section-header">
//               <h3>Code Editor - Python</h3>
//               <div className="example-buttons">
//                 <button onClick={() => loadExample('basic')}>Basic</button>
//                 <button onClick={() => loadExample('math')}>Math</button>
//                 <button onClick={() => loadExample('data')}>Data</button>
//                 <button onClick={() => loadExample('string')}>Strings</button>
//               </div>
//             </div>
//             <div className="editor-wrapper">
//               <Editor
//                 height="100%"
//                 language="python"
//                 value={code}
//                 theme="vs-dark"
//                 onChange={(value) => setCode(value || "")}
//                 options={{
//                   selectOnLineNumbers: true,
//                   roundedSelection: false,
//                   readOnly: false,
//                   cursorStyle: "line",
//                   automaticLayout: true,
//                   fontSize: 14,
//                   lineHeight: 1.5,
//                   minimap: { enabled: false },
//                   scrollBeyondLastLine: false,
//                   wordWrap: "on",
//                 }}
//               />
//             </div>
//           </div>

//           {/* Right Column - Output */}
//           <div className="preview-column">
//             <div className="python-section-header">
//               <h3>Output</h3>
//               <button className="btn-clear-output" onClick={clearOutput}>
//                 Clear Output
//               </button>
//             </div>
//             <div className="output-wrapper">
//               <div className="output-preview">
//                 {output.map((line, index) => (
//                   <div
//                     key={index}
//                     className={`output-line ${
//                       line.startsWith('❌') ? 'error' :
//                       line.startsWith('🔄') ? 'running' :
//                       line.startsWith('🚀') || line.startsWith('✅') || line.startsWith('📦') || line.startsWith('⚙️') ? 'success' : 'normal'
//                     }`}
//                   >
//                     {line.startsWith('❌') ? (
//                       <span className="error-text">❌ {line.replace('❌ ', '')}</span>
//                     ) : line.startsWith('🔄') ? (
//                       <span className="running-text">🔄 {line.replace('🔄 ', '')}</span>
//                     ) : line.startsWith('🚀') ? (
//                       <span className="success-text">🚀 {line.replace('🚀 ', '')}</span>
//                     ) : line.startsWith('✅') ? (
//                       <span className="success-text">✅ {line.replace('✅ ', '')}</span>
//                     ) : line.startsWith('📦') ? (
//                       <span className="success-text">📦 {line.replace('📦 ', '')}</span>
//                     ) : line.startsWith('⚙️') ? (
//                       <span className="success-text">⚙️ {line.replace('⚙️ ', '')}</span>
//                     ) : (
//                       <span className="normal-text">{line}</span>
//                     )}
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default PythonCodeEditor;

import React, { useState, useEffect, useRef } from "react";
import Editor from "@monaco-editor/react";
import "./PythonCodeEditor.css";

// Main Python Code Editor Component
const PythonCodeEditor = () => {
  // ========== STATE MANAGEMENT ==========

  // State for the Python code in the editor
  const [code, setCode] = useState("");

  // State for output messages (array of strings)
  const [output, setOutput] = useState([
    "🚀 Initializing Python environment...",
  ]);

  // State to track if Pyodide is currently loading
  const [isLoading, setIsLoading] = useState(true);

  // State to track if Python environment is ready to use
  const [isReady, setIsReady] = useState(false);

  // State to track if code is currently executing
  const [isRunning, setIsRunning] = useState(false);

  // State for loading progress percentage (0-100)
  const [loadProgress, setLoadProgress] = useState(0);

  // ========== REFERENCES ==========

  // Reference to store the Pyodide instance
  const pyodideRef = useRef(null);

  // Global state reference to manage script loading across component remounts
  const globalStateRef = useRef({
    scriptLoading: false, // Track if script is currently loading
    scriptLoaded: false, // Track if script has been loaded
    pyodideInitializing: false, // Track if Pyodide is initializing
    pyodideInstance: null, // Store the Pyodide instance for reuse
  });

  // ========== PRE-DEFINED PYTHON EXAMPLES ==========

  const defaultExamples = {
    basic: `# Basic Python example
print("Hello from Python!")
print(2 + 2)
print("Python is working! 🎉")`,

    math: `# Math operations
import math

def circle_area(radius):
    return math.pi * radius ** 2

def fibonacci(n):
    if n <= 1:
        return n
    else:
        return fibonacci(n-1) + fibonacci(n-2)

# Test the functions
print(f"Circle area (r=5): {circle_area(5):.2f}")
print(f"Fibonacci(10): {fibonacci(10)}")
print(f"Square root of 64: {math.sqrt(64)}")`,

    data: `# Data manipulation
numbers = [23, 45, 12, 67, 89, 34, 56]

# List operations
print(f"Numbers: {numbers}")
print(f"Sum: {sum(numbers)}")
print(f"Average: {sum(numbers)/len(numbers):.2f}")
print(f"Max: {max(numbers)}")
print(f"Min: {min(numbers)}")

# List comprehension
squared = [x**2 for x in numbers]
print(f"Squared: {squared}")`,

    string: `# String operations
text = "Hello World! This is Python in React."

print(f"Original: {text}")
print(f"Uppercase: {text.upper()}")
print(f"Lowercase: {text.lower()}")
print(f"Word count: {len(text.split())}")
print(f"Reversed: {text[::-1]}")

# String methods
if text.startswith("Hello"):
    print("String starts with 'Hello'")
    
if "Python" in text:
    print("String contains 'Python'")`,
  };

  // ========== INITIALIZATION EFFECTS ==========

  // Effect to set initial code example when component mounts
  useEffect(() => {
    setCode(defaultExamples.basic);
  }, []); // Empty dependency array means this runs only once on mount

  // Main Pyodide initialization effect
  useEffect(() => {
    // Flag to track if component is still mounted
    let isMounted = true;

    // Interval reference for progress updates
    let progressInterval;

    // Function to update loading progress with random increments
    const updateProgress = () => {
      setLoadProgress((prev) => {
        if (prev >= 90) return 90; // Cap at 90% until fully loaded
        return prev + Math.random() * 10; // Random increment
      });
    };

    // Main initialization function for Pyodide
    const initializePython = async () => {
      try {
        // Start progress bar updates every second
        progressInterval = setInterval(updateProgress, 1000);

        // Check if we already have a Pyodide instance (reuse across remounts)
        if (globalStateRef.current.pyodideInstance) {
          console.log("Reusing existing Pyodide instance");
          pyodideRef.current = globalStateRef.current.pyodideInstance;
          if (isMounted) {
            setIsLoading(false);
            setIsReady(true);
            setOutput(["✅ Python ready! Reusing existing runtime."]);
            setLoadProgress(100);
          }
          return; // Exit early since we're reusing existing instance
        }

        // ========== STEP 1: LOAD PYODIDE SCRIPT ==========
        if (isMounted) {
          setOutput((prev) => [...prev, "📦 Loading Pyodide runtime..."]);
        }

        // Load Pyodide script via script tag
        await loadPyodideViaScriptTag();

        // ========== STEP 2: VERIFY LOADER AVAILABILITY ==========
        if (!window.loadPyodide) {
          throw new Error("Pyodide loader not available after loading");
        }

        if (isMounted) {
          setOutput((prev) => [...prev, "⚙️ Downloading Python packages..."]);
          setLoadProgress(30);
        }

        // ========== STEP 3: INITIALIZE PYODIDE RUNTIME ==========
        const pyodide = await window.loadPyodide({
          indexURL: "https://cdn.jsdelivr.net/pyodide/v0.23.4/full/",
        });

        if (isMounted) {
          setOutput((prev) => [...prev, "🔧 Setting up environment..."]);
          setLoadProgress(80);
        }

        // ========== STEP 4: SETUP OUTPUT REDIRECTION ==========
        await setupOutputRedirection(pyodide);

        // Store the instance globally for reuse between component mounts
        globalStateRef.current.pyodideInstance = pyodide;
        globalStateRef.current.scriptLoaded = true;

        if (isMounted) {
          pyodideRef.current = pyodide;
          setIsLoading(false);
          setIsReady(true);
          setLoadProgress(100);
          setOutput(['✅ Python ready! Write your code and click "Run Code".']);
        }
      } catch (error) {
        console.error("Python initialization failed:", error);
        if (isMounted) {
          setOutput((prev) => [
            ...prev,
            `❌ Initialization failed: ${error.message}`,
          ]);
          setIsLoading(false);
        }
      } finally {
        // Always clear the progress interval
        if (progressInterval) {
          clearInterval(progressInterval);
        }
      }
    };

    // Function to load Pyodide script via dynamic script tag
    const loadPyodideViaScriptTag = () => {
      return new Promise((resolve, reject) => {
        // Check if Pyodide is already loaded globally
        if (window.loadPyodide) {
          resolve();
          return;
        }

        // Check if script tag already exists in the document
        const existingScript = document.querySelector('script[src*="pyodide"]');
        if (existingScript) {
          // Wait for existing script to load
          const checkLoad = setInterval(() => {
            if (window.loadPyodide) {
              clearInterval(checkLoad);
              resolve();
            }
          }, 100);

          // Timeout after 10 seconds if script doesn't load
          setTimeout(() => {
            clearInterval(checkLoad);
            reject(new Error("Timeout waiting for existing script"));
          }, 10000);
          return;
        }

        // Create new script element
        const script = document.createElement("script");
        script.src = "https://cdn.jsdelivr.net/pyodide/v0.23.4/full/pyodide.js";

        // Handle successful script load
        script.onload = () => {
          console.log("Pyodide script loaded via script tag");
          // Wait a bit for the global function to become available
          setTimeout(() => {
            if (window.loadPyodide) {
              resolve();
            } else {
              reject(new Error("loadPyodide not available after script load"));
            }
          }, 500);
        };

        // Handle script load error
        script.onerror = () => {
          reject(new Error("Failed to load Pyodide script"));
        };

        // Add script to document head
        document.head.appendChild(script);
      });
    };

    // Function to redirect Python output to React state
    const setupOutputRedirection = async (pyodide) => {
      // Create output capture function
      const captureOutput = (text) => {
        // Only capture non-empty, non-newline text
        if (text && text.trim() && text !== "\n") {
          setOutput((prev) => [...prev, text]);
        }
      };

      // Make capture function available to Pyodide via global window object
      window.pythonOutputHandler = captureOutput;

      // Execute Python code to set up output redirection
      await pyodide.runPythonAsync(`
        import sys
        import js

        # Custom output class to redirect Python output to JavaScript
        class PythonOutput:
            def write(self, text):
                # Filter out empty strings and newlines
                if text and text != '\\n':
                    # Clean the text by removing extra whitespace
                    cleaned_text = text.strip()
                    if cleaned_text:
                        # Call JavaScript handler with cleaned text
                        js.pythonOutputHandler(cleaned_text)
            
            # Required method for output streams
            def flush(self):
                pass

        # Redirect both standard output and error output
        sys.stdout = PythonOutput()
        sys.stderr = PythonOutput()
      `);
    };

    // Start the initialization process
    initializePython();

    // Cleanup function when component unmounts
    return () => {
      isMounted = false; // Prevent state updates after unmount
      if (progressInterval) {
        clearInterval(progressInterval); // Clear interval
      }
    };
  }, []); // Empty dependency array means this runs only once on mount

  // ========== CODE EXECUTION FUNCTION ==========

  const runCode = async () => {
    // Don't run if code is empty or Pyodide isn't ready
    if (!code.trim() || !pyodideRef.current) return;

    setIsRunning(true);

    try {
      // Add running message to output
      setOutput((prev) => [...prev, "🔄 Running code..."]);

      // Run the Python code asynchronously
      let result;
      try {
        result = await pyodideRef.current.runPythonAsync(code);

        // If code returns a value (not None/undefined), display it
        if (result !== undefined && result !== null) {
          const resultStr = String(result);
          if (resultStr && resultStr !== "None") {
            setOutput((prev) => [...prev, `Result: ${resultStr}`]);
          }
        }
      } catch (error) {
        // Handle Python runtime errors
        setOutput((prev) => [...prev, `❌ Error: ${error.message}`]);
      }
    } catch (error) {
      // Handle execution errors
      setOutput((prev) => [...prev, `❌ Execution error: ${error.message}`]);
    } finally {
      // Always set running state to false
      setIsRunning(false);
    }
  };

  // ========== UTILITY FUNCTIONS ==========

  // Load a predefined code example
  const loadExample = (exampleType = "basic") => {
    setCode(defaultExamples[exampleType]);
  };

  // Clear the output panel
  const clearOutput = () => {
    setOutput(
      isReady
        ? ['✅ Python ready! Write your code and click "Run Code".']
        : ["🚀 Initializing Python environment..."]
    );
  };

  // Clear both code and output
  const clearAll = () => {
    setCode("");
    clearOutput();
  };

  // Download current code as a .py file
  const handleSaveCode = () => {
    // Create a blob with the code content
    const blob = new Blob([code], { type: "text/plain" });

    // Create download URL
    const url = URL.createObjectURL(blob);

    // Create temporary anchor element for download
    const a = document.createElement("a");
    a.href = url;
    a.download = "python_code.py";

    // Trigger download
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    // Clean up URL object
    URL.revokeObjectURL(url);
  };

  // Reset the entire Python environment
  const resetPython = async () => {
    // Reset all states
    setIsLoading(true);
    setIsReady(false);
    setOutput(["🚀 Restarting Python environment..."]);
    setLoadProgress(0);

    // Clear global state
    globalStateRef.current.pyodideInstance = null;
    globalStateRef.current.scriptLoaded = false;
    pyodideRef.current = null;

    // Remove any existing Pyodide scripts from DOM
    const scripts = document.querySelectorAll('script[src*="pyodide"]');
    scripts.forEach((script) => script.remove());

    // Clear global variables
    delete window.loadPyodide;
    delete window.pythonOutputHandler;

    // Reload page for clean start
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  // ========== COMPONENT RENDER ==========

  return (
    <div className="python-code-editor-container">
      {/* Header Section with Controls */}
      <div className="python-editor-header rounded-t-lg">
        <div className="python-language-tabs">
          <button className="python-tab-btn active">Python</button>
        </div>

        {/* Control Buttons */}
        <div className="python-control-buttons">
          {/* Run Code Button */}
          <button
            className={`btn btn-run ${
              !code.trim() || isRunning || !isReady ? "disabled" : ""
            }`}
            onClick={runCode}
            disabled={!code.trim() || isRunning || !isReady}
          >
            <span>▶</span> Run Code
          </button>

          {/* Save Code Button */}
          <button className="btn" onClick={handleSaveCode}>
            <span>💾</span> Save Code
          </button>

          {/* Clear All Button */}
          <button className="btn btn-clear" onClick={clearAll}>
            <span>🗑️</span> Clear
          </button>

          {/* Reset Button (only shows when not ready) */}
          {!isReady && (
            <button className="btn btn-reset" onClick={resetPython}>
              <span>🔄</span> Retry
            </button>
          )}
        </div>
      </div>

      {/* Loading Indicator - Enhanced with the second code's styling */}
      {isLoading && (
        <div
          style={{
            textAlign: "center",
            marginBottom: "30px",
            padding: "30px",
            background: "white",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            margin: "20px",
          }}
        >
          <h2>🚀 Initializing Python...</h2>
          <p>Downloading Python runtime. This may take a while.</p>

          {/* Enhanced Progress Bar */}
          <div
            style={{
              width: "100%",
              height: "8px",
              background: "#ecf0f1",
              borderRadius: "4px",
              marginTop: "20px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${loadProgress}%`,
                height: "100%",
                background: "linear-gradient(90deg, #3498db, #2ecc71)",
                animation: "loading 2s infinite ease-in-out",
                borderRadius: "4px",
                transition: "width 0.3s ease",
              }}
            ></div>
          </div>

          {/* Progress Text */}
          <p
            style={{
              fontSize: "1.2rem",
              fontWeight: "bold",
              marginTop: "15px",
              color: "#3498db",
            }}
          >
            {Math.round(loadProgress)}%
          </p>

          {/* Loading Details */}
          {loadProgress > 0 && loadProgress < 100 && (
            <p
              style={{
                fontSize: "0.9rem",
                color: "#7f8c8d",
                marginTop: "10px",
              }}
            >
              Loading Pyodide runtime... Please wait.
            </p>
          )}
          {loadProgress >= 100 && (
            <p
              style={{
                fontSize: "0.9rem",
                color: "#7f8c8d",
                marginTop: "10px",
              }}
            >
              Finalizing setup...
            </p>
          )}

          {/* CSS Animation */}
          <style>
            {`
              @keyframes loading {
                0% { transform: translateX(-100%); }
                50% { transform: translateX(0%); }
                100% { transform: translateX(100%); }
              }
            `}
          </style>
        </div>
      )}

      {/* Main Editor and Output Layout (only shows when ready) */}
      {isReady && (
        <div className="editor-preview-container rounded-b-lg">
          {/* Left Column - Code Editor */}
          <div className="editor-column">
            <div className="python-section-header">
              <h3>Code Editor - Python</h3>

              {/* Example Buttons */}
              <div className="example-buttons">
                <button onClick={() => loadExample("basic")}>Basic</button>
                <button onClick={() => loadExample("math")}>Math</button>
                <button onClick={() => loadExample("data")}>Data</button>
                <button onClick={() => loadExample("string")}>Strings</button>
              </div>
            </div>

            {/* Monaco Code Editor */}
            <div className="editor-wrapper">
              <Editor
                height="100%"
                language="python"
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

          {/* Right Column - Output Panel */}
          <div className="preview-column">
            <div className="python-section-header">
              <h3>Output</h3>
              <div>
                <button className="btn-clear-output" onClick={clearOutput}>
                  Clear Output
                </button>
              </div>
            </div>

            {/* Output Display Area */}
            <div className="output-wrapper">
              <div className="output-preview">
                {/* Map through output lines and apply appropriate styling */}
                {output.map((line, index) => (
                  <div
                    key={index}
                    className={`output-line ${
                      // Apply different CSS classes based on line content
                      line.startsWith("❌")
                        ? "error"
                        : line.startsWith("🔄")
                        ? "running"
                        : line.startsWith("🚀") ||
                          line.startsWith("✅") ||
                          line.startsWith("📦") ||
                          line.startsWith("⚙️") ||
                          line.startsWith("🔧")
                        ? "status"
                        : "normal"
                    }`}
                  >
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PythonCodeEditor;
