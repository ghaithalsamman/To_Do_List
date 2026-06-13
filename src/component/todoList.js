import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Todo from "./todo";
import { useContext, useState } from "react";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { MyContext } from "../contextComponent";
import { v4 as uuidv4 } from "uuid";
export default function TodoList() {
  const { tasks, setTask } = useContext(MyContext);
  const [addTask, setAddTask] = useState("");
  const [typeBtn, setTypeBtn] = useState("all");
  const completedTask = tasks.filter((t) => {
    return t.isCompleted;
  });
  const inCompletedTask = tasks.filter((t) => {
    return !t.isCompleted;
  });
  let tasksWillShowing = tasks;
  if (typeBtn == "completed") {
    tasksWillShowing = completedTask;
  } else if (typeBtn == "incompleted") {
    tasksWillShowing = inCompletedTask;
  } else if (typeBtn == "all") {
    tasksWillShowing = tasks;
  }
  const tasksMAp = tasksWillShowing.map((t) => (
    <>
      <Todo key={t.id} todo={t} />
    </>
  ));
  return (
    <Container maxWidth="md">
      <Card sx={{ minWidth: 275, backgroundColor: "#bc90cfb0" }}>
        <CardContent>
          <Typography variant="h2" component="div">
            My Tasks
            <Divider variant="middle" style={{ marginTop: -10 }} />
            <ToggleButtonGroup
              value={typeBtn}
              onChange={(e) => {
                setTypeBtn(e.target.value);
              }}
              color="secondary"
              aria-label="Platform"
              exclusive
              size="large"
              variant="text"
              sx={{ marginTop: "30px", direction: "ltr" }}
            >
              <ToggleButton value="incompleted" className="Bn-Dedign">
                incompleted
              </ToggleButton>
              <ToggleButton value="completed" className="Bn-Dedign">
                completed
              </ToggleButton>
              <ToggleButton value="all" className="Bn-Dedign">
                all
              </ToggleButton>
            </ToggleButtonGroup>
            {tasksMAp}
            <Grid
              className={
                typeBtn == "all" ? "grid-style-show" : "grid-style-none"
              }
              container
              spacing={2}
              style={{ marginTop: "20px" }}
            >
              <Grid size={8} sx={{ display: "flex" }}>
                <TextField
                  value={addTask}
                  onChange={(e) => {
                    setAddTask(e.target.value);
                  }}
                  color="secondary"
                  id="outlined-basic"
                  label="Task Title"
                  variant="outlined"
                  style={{ width: "100%" }}
                />
              </Grid>
              <Grid
                size={4}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-around",
                }}
              >
                <Button
                  onClick={() => {
                    const newTask = [...tasks, { id: uuidv4(), task: addTask }];
                    setTask(newTask);
                    setAddTask("");
                    localStorage.setItem("tasks", JSON.stringify(newTask));
                  }}
                  color="secondary"
                  variant="contained"
                  style={{
                    width: "100%",
                    height: "100%",
                  }}
                  disabled={addTask.length == 0}
                >
                  Add
                </Button>
              </Grid>
            </Grid>
          </Typography>
        </CardContent>
      </Card>
    </Container>
  );
}
