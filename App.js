import "./App.css";
import Navbar from "./components/Navbar";
import StudentCard from "./components/StudentCard";
import Stats from "./components/Stats";

function App() {
  const students = [
    {
      name: "Rahul Sharma",
      course: "BCA AI & DS",
      progress: "85%",
      status: "Running"
    },
    {
      name: "Aman Verma",
      course: "B.Tech CSE",
      progress: "70%",
      status: "Running"
    },
    {
      name: "Priya Singh",
      course: "BBA",
      progress: "90%",
      status: "Completed"
    }
  ];

  return (
    <div>
      <Navbar />

      <div className="container">
        <h1 className="heading">Student Running Dashboard</h1>

        <Stats />

        <div className="card-container">
          {students.map((student, index) => (
            <StudentCard
              key={index}
              name={student.name}
              course={student.course}
              progress={student.progress}
              status={student.status}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
