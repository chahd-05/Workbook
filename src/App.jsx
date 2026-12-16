import StudentCard from "./StudentCard";
import Counter from "./counter";
import ProductCard from "./ProductCard";
import { useState } from "react";

const students = [
    { id: 1, name: 'Ahmed', age: 22, course: 'Full Stack', score: 85 },
    { id: 2, name: 'Sara', age: 21, course: 'Frontend', score: 92 },
    { id: 3, name: 'Youssef', age: 23, course: 'Backend', score: 45 },
    { id: 4, name: 'Salma', age: 20, course: 'Frontend', score: 50 },
];

const products = [
  { id: 1, name: 'Laptop', price: 8000, category: 'Electronics' },
  { id: 2, name: 'Phone', price: 3500, category: 'Electronics' },
  { id: 3, name: 'Chair', price: 500, category: 'Furniture' },
  { id: 4, name: 'Desk', price: 1200, category: 'Furniture' },
  { id: 5, name: 'Headphones', price: 300, category: 'Electronics' },
  { id: 6, name: 'Notebook', price: 30, category: 'Office' },
];

function App() {

    const [search, setSearch] = useState("");

    const filtredProducts = products.filter((product) => 
        product.name.toLowerCase().includes(search.toLocaleLowerCase())
    );

    return (

        <div>

            <input 
            type="text" 
            placeholder="search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />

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
                {filtredProducts.map((product) => (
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