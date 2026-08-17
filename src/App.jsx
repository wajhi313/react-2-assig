import { useState } from 'react'
import './App.css'

// SImple component Task 1

// function StudentCard ({ studentNumber, name, course, Age }) {
//   return (
//     <div>
//       <h2>Id: {studentNumber}</h2>
//       <p>Name: {name}</p>
//       <p>Course: {course}</p>
//       <p>Age: {Age}</p>
//     </div>
//   )
// }

// function StuCall() {
//   return (
//     <>
//       <StudentCard
//         studentNumber="1"
//         name="Wajhi"
//         course="HTML/CSS"
//         Age="18"
//       />

//       <StudentCard
//         studentNumber="2"
//         name="ALi"
//         course="javascript"
//         Age="19"
//       />

//       <StudentCard
//         studentNumber="3"
//         name="Ahmed"
//         course="Typescript"
//         Age="20"
//       />

//       <StudentCard
//         studentNumber="4"
//         name="David"
//         course="React"
//         Age="22"
//       />
//     </>
//   )
// }

// another 


// let student = [
//   { id: 1, name: "Ali", course: "React", age: 22 },
//   { id: 2, name: "Ahmed", course: "javascript", age: 22 },
//   { id: 3, name: "Hassan", course: "HTML/CSS", age: 21 }
// ]

// function App() {
//   return (
//     <><StuCall /> 
//     <div className='App'>
//       {student.map((item) => (
//         <div key={item.id}>
//           <h3>{item.name}</h3>
//           <p>Course: {item.course}</p>
//           <p>Age: {item.age} </p>
//         </div>
//       ))}
//     </div> </>
//   )
// }



// Task 2 cards components bana or inline styling krni hai

// function StudentCard(props) {

//   let status;
//   if (props.age >= 22) {
//     status = "adult age"
//   } else {
//     status = "young age"
//   }

//   return (
//     <div style={{
//       padding: "20px",
//       margin: "10px",
//       border: "1px solid black",
//       borderRadius: "10px",
//       backgroundColor: "lightblue"
//     }}>
//       <h2 className='studentName'>{props.studentName}</h2>
//       <p className='course'>course: {props.course}</p>
//       <p className={props.age >= 22 ? "adult" : "young"}>
//         {props.age >= 22 ? "adult" : "young"}
//         - age: {props.age}</p>
//       {props.age >= 22 ? "senior student" : "junior student"}
//       <p> {status}</p>
//     </div>
//   )
// }

// function App() {
//   return (
//     <div>
//       {student.map((item) => (
//         <StudentCard
//           key={item.id}
//           studentName={item.name}
//           course={item.course}
//           age={item.age}
//         />
//       ))}
//     </div>
//   )
// }

// props destructoring 

// function ProductCard({ name, price, categories }) {
//   return (
//     <div style={{
//       border: "1px solid blue",
//       margin: "2px"
//     }}>
//       <p style={{
//         padding: "10px"
//       }}
//       >product: {name}</p>
//       <p  style={{
//         padding: "10px"
//       }}>price: {price}</p>
//       <p  style={{
//         padding: "10px"
//       }}>categories {categories}</p>
//     </div>
//   )
// }

// function App() {
//   return (
//     <>
//       <ProductCard
//         name="iphone 11 "
//         price="1000$"
//         categories="mobile"
//       />

//         <ProductCard
//         name="iphone 14"
//         price="2000$"
//         categories="mobile"
//       />

//         <ProductCard
//         name="iphone 16"
//         price="3500$"
//         categories="mobile"
//       />
//     </>

//   )
// }

const Product = [
  { id: 101, name: "iphone", price: 60000, category: "electronic", stock: 10 },
  { id: 102, name: "samsung", price: 40000, category: "electronic", stock: 6 },
  { id: 103, name: "infinix", price: 15000, category: "electronic", stock: 0 },
]

// product reusable component 
const ProductCard = ({ id, name, price, category, stock }) => {
  let status;
  if (stock > 0) {
    status = "Instock"
  } else {
    status = "out of stock"
  }
  return (
    <div style={{
      border: "1px solid black"
    }}>
      <h2>{name}</h2>
      <p className={price > 50000 ? "Expensive" : "normal" }>price: {price}</p>
      <p>category: {category}</p>
      <p>stock:{stock}</p>
      {/* <p>{stock > 0 ? "in stock" : "out of stock"}</p> */}
      <p>{status}</p>
      {stock > 0 ? <button>buy now</button> : <button disabled>buy now</button>}
      {stock > 0 && "in stock"}
    </div>
  )
}

function App() {
  return (
    <>
      {Product.map((item) => (
        <div key={item.id}>
          <ProductCard
            name={item.name}
            price={item.price}
            category={item.category}
            stock={item.stock}
          />

        </div>
      ))}
    </>
  )
}



export default App
