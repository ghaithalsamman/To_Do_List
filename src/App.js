import "./App.css";
import TodoList from "./component/todoList";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { MyContext } from "./contextComponent";
import { useState , useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
const theme = createTheme({
  typography: {
    fontFamily: ["A"],
  },
});

function App() {
  const [tasks, setTask] = useState([
    {
      id: uuidv4(),
      task: "HTML + CSS",
      isCompleted: false,
    },
    {
      id: uuidv4(),
      task: "Java Script",
      isCompleted: false,
    },
    {
      id: uuidv4(),
      task: "React.js",
      isCompleted: false,
    },
  ]);
  useEffect(()=>{setTask(JSON.parse(localStorage.getItem("tasks")) ?? []) 
},[])
  return (
    <ThemeProvider theme={theme}>
      <div
        className="App"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh", 
          direction: "rtl",
          backgroundColor: "#a365bd54",
        }}
      >
        <MyContext.Provider value={{ tasks, setTask }}>
          <TodoList />
        </MyContext.Provider>
      </div>
    </ThemeProvider>
  );
}

export default App;
