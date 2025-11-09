import { useState } from "react";
import Editor from "@monaco-editor/react";
import Navbar from "./Components/Navbar";
import Axios from "axios";
import "./assets/spinner.svg";

function App() {
  // State variable to set users source code
  const [userCode, setUserCode] = useState(``);

  // State variable to set editors default language
  const [userLang, setUserLang] = useState("python");

  // State variable to set editors default theme
  const [userTheme, setUserTheme] = useState("vs-dark");

  // State variable to set editors default font size
  const [fontSize, setFontSize] = useState(20);

  // State variable to set users input
  const [userInput, setUserInput] = useState("");

  // State variable to set users output
  const [userOutput, setUserOutput] = useState("");

  // Loading state variable to show spinner
  // while fetching data
  const [loading, setLoading] = useState(false);

  const options = {
    fontSize: fontSize,
  };

  // Function to call the compile endpoint
  function compile() {
    setLoading(true);
    if (userCode === ``) {
      return;
    }

    // Post request to compile endpoint
    Axios.post(`http://localhost:8000/compile`, {
      code: userCode,
      language: userLang,
      input: userInput,
    })
      .then((res) => {
        setUserOutput(res.data.stdout || res.data.stderr);
      })
      .then(() => {
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setUserOutput(
          "Error: " + (err.response ? err.response.data.error : err.message)
        );
        setLoading(false);
      });
  }

  // Function to clear the output screen
  function clearOutput() {
    setUserOutput("");
  }

  return (
    <div className="h-screen w-full overflow-hidden bg-linear-to-br from-gray-900 via-gray-800 to-gray-900">
      <Navbar
        userLang={userLang}
        setUserLang={setUserLang}
        userTheme={userTheme}
        setUserTheme={setUserTheme}
        fontSize={fontSize}
        setFontSize={setFontSize}
      />
      <div className="flex h-[calc(100vh-50px)] gap-1 p-1">
        {/* Editor Section */}
        <div className="flex-[60%] flex flex-col bg-[#1e1e1e] rounded-lg shadow-2xl overflow-hidden border border-gray-700">
          <div className="flex items-center justify-between bg-[#2d2d30] px-4 py-2 border-b border-gray-700">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="ml-3 text-gray-400 text-sm font-medium">
                Code Editor
              </span>
            </div>
            <button
              className="flex items-center gap-2 px-6 py-2 bg-linear-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-lg shadow-lg hover:from-green-600 hover:to-emerald-700 active:scale-95 transition-all duration-200 z-10"
              onClick={() => compile()}
              disabled={loading}
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
              Run Code
            </button>
          </div>
          <div className="flex-1 relative">
            <Editor
              options={options}
              height="100%"
              width="100%"
              theme={userTheme}
              language={userLang}
              defaultLanguage="python"
              defaultValue="# Enter your code here"
              onChange={(value) => {
                setUserCode(value);
              }}
            />
          </div>
        </div>

        {/* Input/Output Section */}
        <div className="flex-[40%] flex flex-col gap-1">
          {/* Input Section */}
          <div className="flex-1 flex flex-col bg-[#1e1e1e] rounded-lg shadow-2xl overflow-hidden border border-gray-700">
            <div className="flex items-center bg-[#2d2d30] px-4 py-2 border-b border-gray-700">
              <span className="text-emerald-400 text-sm font-semibold uppercase tracking-wide">
                📥 Input
              </span>
            </div>
            <textarea
              className="flex-1 w-full resize-none bg-[#1e1e1e] text-gray-100 p-4 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              placeholder="Enter input here..."
              onChange={(e) => setUserInput(e.target.value)}
            />
          </div>

          {/* Output Section */}
          <div className="flex-1 flex flex-col bg-[#1e1e1e] rounded-lg shadow-2xl overflow-hidden border border-gray-700">
            <div className="flex items-center justify-between bg-[#2d2d30] px-4 py-2 border-b border-gray-700">
              <span className="text-blue-400 text-sm font-semibold uppercase tracking-wide">
                📤 Output
              </span>
              {userOutput && (
                <button
                  onClick={() => clearOutput()}
                  className="px-3 py-1 text-xs bg-red-500/20 text-red-400 rounded hover:bg-red-500/30 transition-colors"
                >
                  Clear
                </button>
              )}
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center gap-4">
                  <div className="relative">
                    <div className="w-16 h-16 border-4 border-gray-700 border-t-emerald-500 rounded-full animate-spin"></div>
                    <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-blue-500 rounded-full animate-spin animation-delay-150"></div>
                  </div>
                  <p className="text-gray-400 text-sm animate-pulse">
                    Compiling and running...
                  </p>
                </div>
              ) : userOutput ? (
                <pre className="text-sm text-gray-100 whitespace-pre-wrap font-mono leading-relaxed">
                  {userOutput}
                </pre>
              ) : (
                <div className="h-full flex items-center justify-center">
                  <p className="text-gray-500 text-sm">
                    Output will appear here...
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
