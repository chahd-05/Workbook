import StudentCard from "./StudentCard";
import Counter from "./counter";

const students = [
    { id: 1, name: 'Ahmed', age: 22, course: 'Full Stack', score: 85 },
    { id: 2, name: 'Sara', age: 21, course: 'Frontend', score: 92 },
    { id: 3, name: 'Youssef', age: 23, course: 'Backend', score: 45 },
    { id: 4, name: 'Salma', age: 20, course: 'Frontend', score: 50 },
];

function App() {
    return (
        <div>
            {students.map((student) => (
                <StudentCard
                    key={student.id}
                    name={student.name}
                    age={student.age}
                    course={student.course}
                    score={student.score}
                />
            ))}
            <br />
            <br />
            <div>
                <Counter />
            </div>
        </div>
        
    )
}

export default App;