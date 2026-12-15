function StudentCard({ name, age, course, score }) {

    const passed = score >= 50;

    return (
        <div>

            <div>
                <li>name: {name}</li>
                <li>age: {age}</li>
                <li>course: {course}</li>
                <li>score: {score}</li>
            </div>

            <span>
                {passed ? "Passed" : "Failed"}
            </span>

        </div>
    )
}

export default StudentCard;