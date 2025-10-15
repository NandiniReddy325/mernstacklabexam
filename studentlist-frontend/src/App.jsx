import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
  Snackbar,
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Grid,
} from "@mui/material";

function App() {
  const [students, setStudents] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [newName, setNewName] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const [newStudent, setNewStudent] = useState({
    studentId: "",
    name: "",
    age: "",
    department: "",
  });

  const API_URL = "http://localhost:5000/api/students";

  // Fetch students
  useEffect(() => {
    axios
      .get(API_URL)
      .then((res) => setStudents(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Edit student
  const handleEdit = (student) => {
    setSelectedStudent(student);
    setNewName(student.name);
    setOpenDialog(true);
  };

  const handleSave = () => {
    axios
      .put(`${API_URL}/${selectedStudent._id}`, { name: newName })
      .then((res) => {
        setStudents(
          students.map((s) => (s._id === res.data._id ? res.data : s))
        );
        setSnackbarOpen(true);
        setOpenDialog(false);
      })
      .catch((err) => console.error(err));
  };

  // Add new student
  const handleAddStudent = (e) => {
    e.preventDefault();
    axios
      .post(API_URL, newStudent)
      .then((res) => {
        setStudents([...students, res.data]);
        alert("✅ Student added successfully!");
        setNewStudent({
          studentId: "",
          name: "",
          age: "",
          department: "",
        });
      })
      .catch((err) => {
        console.error(err);
        alert("❌ Error: Student ID must be unique!");
      });
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h3" align="center" gutterBottom>
        Student Management
      </Typography>

      {/* Add New Student Form */}
      <Card sx={{ mb: 4, p: 2, backgroundColor: "#f9f9f9" }}>
        <Typography variant="h5" mb={2}>
          Add New Student
        </Typography>
        <form onSubmit={handleAddStudent}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Student ID"
                fullWidth
                required
                value={newStudent.studentId}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, studentId: e.target.value })
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Name"
                fullWidth
                required
                value={newStudent.name}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, name: e.target.value })
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Age"
                type="number"
                fullWidth
                value={newStudent.age}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, age: e.target.value })
                }
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Department"
                fullWidth
                value={newStudent.department}
                onChange={(e) =>
                  setNewStudent({ ...newStudent, department: e.target.value })
                }
              />
            </Grid>
          </Grid>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ mt: 2 }}
          >
            Add Student
          </Button>
        </form>
      </Card>

      {/* Student Cards */}
      <Grid container spacing={3}>
        {students.map((student) => (
          <Grid item xs={12} sm={6} key={student._id}>
            <Card sx={{ minHeight: 150, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <CardContent>
                <Typography variant="h6">
                  {student.name} ({student.studentId})
                </Typography>
                <Typography color="text.secondary">
                  Age: {student.age} | Department: {student.department}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  size="small"
                  variant="outlined"
                  onClick={() => handleEdit(student)}
                >
                  Edit
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Edit Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Edit Student Name</DialogTitle>
        <DialogContent>
          <TextField
            label="Name"
            fullWidth
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave}>
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        message="Student updated successfully"
        onClose={() => setSnackbarOpen(false)}
      />
    </Container>
  );
}

export default App;
