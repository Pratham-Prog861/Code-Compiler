import Select from "react-select";

const Navbar = ({
  userLang,
  setUserLang,
  userTheme,
  setUserTheme,
  fontSize,
  setFontSize,
}) => {
  const languages = [
    { value: "c", label: "C" },
    { value: "cpp", label: "C++" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
  ];
  const themes = [
    { value: "vs-dark", label: "Dark" },
    { value: "light", label: "Light" },
  ];

  const customSelectStyles = {
    control: (base) => ({
      ...base,
      backgroundColor: "#1e1e1e",
      borderColor: "#374151",
      minHeight: "32px",
      boxShadow: "none",
      "&:hover": {
        borderColor: "#10b981",
      },
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "#1e1e1e",
      border: "1px solid #374151",
    }),
    option: (base, state) => ({
      ...base,
      backgroundColor: state.isFocused ? "#10b981" : "#1e1e1e",
      color: state.isFocused ? "#ffffff" : "#e5e5e5",
      cursor: "pointer",
      "&:active": {
        backgroundColor: "#059669",
      },
    }),
    singleValue: (base) => ({
      ...base,
      color: "#e5e5e5",
    }),
    input: (base) => ({
      ...base,
      color: "#e5e5e5",
    }),
  };

  return (
    <div className="flex items-center px-6 h-[50px] bg-linear-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700 shadow-lg">
      <div className="flex items-center gap-3 mr-auto">
        <div className="w-8 h-8 bg-linear-to-br from-emerald-500 to-blue-600 rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-lg">{"</>"}</span>
        </div>
        <h1 className="text-xl font-bold bg-linear-to-r from-emerald-400 to-blue-500 bg-clip-text text-transparent">
          Code Compiler
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <label className="text-gray-400 text-xs font-medium uppercase">
            Language
          </label>
          <div className="w-32">
            <Select
              options={languages}
              value={languages.find((lang) => lang.value === userLang)}
              onChange={(e) => setUserLang(e.value)}
              placeholder={userLang}
              styles={customSelectStyles}
            />
          </div>
        </div>

        <div className="w-px h-6 bg-gray-700"></div>

        <div className="flex items-center gap-2">
          <label className="text-gray-400 text-xs font-medium uppercase">
            Theme
          </label>
          <div className="w-28">
            <Select
              options={themes}
              value={themes.find((theme) => theme.value === userTheme)}
              onChange={(e) => setUserTheme(e.value)}
              placeholder={userTheme}
              styles={customSelectStyles}
            />
          </div>
        </div>

        <div className="w-px h-6 bg-gray-700"></div>

        <div className="flex items-center gap-3">
          <label className="text-gray-400 text-xs font-medium uppercase">
            Font
          </label>
          <input
            type="range"
            min="18"
            max="30"
            value={fontSize}
            step="2"
            onChange={(e) => {
              setFontSize(e.target.value);
            }}
            className="w-20 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
          />
          <span className="text-emerald-400 text-xs font-mono font-semibold w-6 text-center">
            {fontSize}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
