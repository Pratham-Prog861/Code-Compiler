# 🚀 Code Compiler - Online Code Editor

A modern, feature-rich online code compiler built with React, Express, and Monaco Editor. Write, compile, and run code in multiple programming languages directly in your browser with a sleek, professional UI.

![Code Compiler](https://img.shields.io/badge/React-19.1.1-blue?logo=react)
![Express](https://img.shields.io/badge/Express-5.1.0-green?logo=express)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.1.17-38bdf8?logo=tailwindcss)
![Monaco Editor](https://img.shields.io/badge/Monaco_Editor-4.7.0-0078d7)

## ✨ Features

- 🎨 **Modern UI** - Beautiful, responsive interface inspired by top online editors
- 💻 **Multi-Language Support** - C, C++, Python, and Java
- 🌓 **Theme Switching** - Dark and Light themes for comfortable coding
- 📝 **Monaco Editor** - VS Code's powerful editor with syntax highlighting
- ⚡ **Real-time Compilation** - Fast code execution using Piston API
- 📥 **Input/Output Panels** - Separate sections for stdin and program output
- 🎯 **Customizable Font Size** - Adjust editor font size on the fly
- 🔄 **Loading States** - Smooth animations during code compilation

## 🛠️ Tech Stack

### Frontend

- **React 19** - Modern UI library
- **Vite** - Lightning-fast build tool
- **TailwindCSS 4** - Utility-first CSS framework
- **Monaco Editor** - VS Code's editor component
- **Axios** - HTTP client for API requests
- **React Select** - Customizable select dropdowns

### Backend

- **Express** - Fast, minimalist web framework
- **Piston API** - Code execution engine
- **CORS** - Cross-origin resource sharing

## 📦 Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Clone the Repository

```bash
git clone https://github.com/Pratham-Prog861/Code-Compiler.git

cd code-compiler
```

### Install Dependencies

**Client:**

```bash
cd client
npm install
```

**Server:**

```bash
cd server
npm install
```

## 🚀 Running the Application

### Start the Backend Server

```bash
cd server
npm run dev
```

Server will run on `http://localhost:8000`

### Start the Frontend

```bash
cd client
npm run dev
```

Client will run on `http://localhost:5173`

### Access the Application

Open your browser and navigate to `http://localhost:5173`

## 📁 Project Structure

```bash
code-compiler/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/    # React components
│   │   │   └── Navbar.jsx
│   │   ├── assets/        # Images and static files
│   │   ├── App.jsx        # Main app component
│   │   ├── main.jsx       # Entry point
│   │   └── index.css      # Global styles
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/                # Backend Express server
│   ├── index.js          # Server entry point
│   └── package.json
│
└── Readme.md
```

## 🎯 Usage

1. **Select Language** - Choose from C, C++, Python, or Java
2. **Write Code** - Use the Monaco editor to write your code
3. **Add Input** - Provide stdin input if needed
4. **Run Code** - Click the "Run Code" button
5. **View Output** - See the execution results in the output panel

## 🌐 API Endpoints

### POST `/compile`

Compiles and executes code

**Request Body:**

```json
{
  "code": "print('Hello World')",
  "language": "python",
  "input": ""
}
```

**Response:**

```json
{
  "stdout": "Hello World\n",
  "stderr": "",
  "code": 0
}
```

## 🎨 Supported Languages

| Language | Version |
| -------- | ------- |
| C        | 10.2.0  |
| C++      | 10.2.0  |
| Python   | 3.10.0  |
| Java     | 15.0.2  |

## 🔧 Configuration

### Client Configuration

- **Vite Config**: `client/vite.config.js`
- **Tailwind Config**: Configured via `@tailwindcss/vite` plugin
- **Port**: Default 5173 (configurable in Vite)

### Server Configuration

- **Port**: Default 8000 (set in `server/index.js`)
- **API**: Uses Piston API at `https://emkc.org/api/v2/piston/execute`

## 🚀 Build for Production

### Build Frontend

```bash
cd client
npm run build
```

Production files will be in `client/dist/`

### Preview Production Build

```bash
cd client
npm run preview
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- [Piston API](https://github.com/engineer-man/piston) - Code execution engine
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - VS Code's editor
- [TailwindCSS](https://tailwindcss.com/) - Styling framework

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

Made with ❤️ by developers, for developers
