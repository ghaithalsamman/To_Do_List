import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import CheckIcon from "@mui/icons-material/Check";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import { MyContext } from "../contextComponent";
import { useContext, useState } from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
export default function Todo({ todo }) {
  const { tasks, setTask } = useContext(MyContext);
  const [deleteDialogShow, setdeleteDialogShow] = useState(false);
  const [updateDialogShow, setupdateDialogShow] = useState(false);
  const [updateTask, setUpdateTask] = useState({title:todo.task});
  function handleCheck() {
    let completedTask = tasks.map((t) => {
      if (t.id == todo.id) {
        t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    localStorage.setItem("tasks",JSON.stringify(completedTask))
    setTask(completedTask);
  }
  function handleDeleted() {
    const deletedTask = tasks.filter((t) => {
      return t.id != todo.id;
    });
    localStorage.setItem("tasks",JSON.stringify(deletedTask))
    setTask(deletedTask);
    setdeleteDialogShow(false);
  }
  function handleEdite() {
    const editeTask = tasks.map((t) => {
      if (t.id == todo.id) {
        return { ...t, task: updateTask.title };
      } else {
        return t;
      } 
    });
        localStorage.setItem("tasks",JSON.stringify(editeTask))
    setTask(editeTask);
    setupdateDialogShow(false)
  }
  return (
    <>
      <Dialog
        open={updateDialogShow}
        onClose={() => setupdateDialogShow(false)}
      >
        <DialogTitle>Edite This Task</DialogTitle>
        <DialogContent>
            <TextField
              value={updateTask.title}
              onChange={(t) => setUpdateTask({ title: t.target.value })}
              sx={{ width: "500px" }}
              margin="dense"
              id="name"
              name="email"
              label="Title"
              fullWidth
              variant="standard"
            />
        </DialogContent>
        <DialogActions style={{ direction: "rtl" }}>
          <Button onClick={() => setupdateDialogShow(false)}>Cancel</Button>
          <Button onClick={handleEdite} type="submit" form="subscription-form">
            CONFIRM
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={deleteDialogShow}
        onClose={() => setdeleteDialogShow(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        role="alertdialog"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are You Sure You Want To Delete This Task?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            If You Agree , You Will Not Be Able To Recover The Task After
            Deletion
          </DialogContentText>
        </DialogContent>
        <DialogActions style={{ direction: "rtl" }}>
          <Button autoFocus onClick={() => setdeleteDialogShow(false)}>
            Disagree
          </Button>
          <Button onClick={handleDeleted}>Agree</Button>
        </DialogActions>
      </Dialog>
      <Card
        className="Card-Dedign"
        sx={{
          minWidth: 275,
          marginTop: 5,
          backgroundColor: "#a365bd54",
        }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid
              size={8}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "right",
              }}
            >
              <Typography variant="h4" component="div" style={{textDecoration: todo.isCompleted?"line-through":"none"}}>
                {todo.task}
              </Typography>
            </Grid>
            <Grid
              size={4}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-around",
              }}
            >
              <IconButton
                onClick={handleCheck}
                className={
                  todo.isCompleted
                    ? "Icon Icon-Check-Design-2 "
                    : "Icon Icon-Check-Design-1"
                }
                aria-label="delete"
              >
                <CheckIcon />
              </IconButton>
              <IconButton
                onClick={() => setupdateDialogShow(true)}
                className="Icon"
                aria-label="delete"
                sx={{
                  color: "#f77dc0",
                  backgroundColor: "white",
                  border: "solid #f77dc0 3px",
                  marginLeft: 1,
                }}
              >
                <EditIcon />
              </IconButton>
              <IconButton
                className="Icon"
                aria-label="delete"
                sx={{
                  color: "#f67148",
                  backgroundColor: "white",
                  border: "solid #f67148 3px",
                  marginLeft: 1,
                }}
                onClick={() => setdeleteDialogShow(true)}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
