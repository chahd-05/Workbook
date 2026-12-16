import StudentCard from "./StudentCard";
import Counter from "./counter";
import ProductCard from "./ProductCard";

const students = [
    { id: 1, name: 'Ahmed', age: 22, course: 'Full Stack', score: 85 },
    { id: 2, name: 'Sara', age: 21, course: 'Frontend', score: 92 },
    { id: 3, name: 'Youssef', age: 23, course: 'Backend', score: 45 },
    { id: 4, name: 'Salma', age: 20, course: 'Frontend', score: 50 },
];

const products = [
    { id: 1, name: "Phone", category: "Electronics", price: 3000 },
    { id: 2, name: "Chair", category: "Furniture", price: 500 },
    { id: 3, name: "Headphones", category: "Electronics", price: 700 },
    { id: 4, name: "Desk", category: "Furniture", price: 1200 },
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

            <article>
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                    />
                ))}
            </article>
                <br />
                <br />
                <br />
            <div>
                {products.filter((product) => product.price < 1000)
                .map((product) => (
                    <ProductCard 
                        key={product.id}
                        product={product}
                    />
                ))
                }
            </div>
        </div>
    )
}

export default App;