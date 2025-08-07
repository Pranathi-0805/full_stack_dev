/*
import React from "react";
import Student from "./Student";
import Training from "./Training"; 

const App = () => {
  return (
  <div>
    {/*calling the components}
    <Student name = "Pranathi" branch="CSE" clg="MRCET"/>
    <Training course="Python FullStack"/>
    <Student name = "Pranu" branch="AIML" clg="MRCET"/>
    <Training course="Java FullStack"/>
  </div>
  );
};
export default App;
*/



{/*import Book from "./Book";
const data1={
  name:"The Psychology of Money",
  type:" You can save more money by not feeling the need to keep up with what others are doing. And the most important aspect of saving money is that it gives you choices, the opportunity, and freedom to wait for the right chances",
  photo:"book1.webp",
  price:"₹349",
  SoldOut:true
}
const data2={
  name:"The Reality of Everything",
  type: "It tells the story of Morgan Bartley, who is trying to rebuild her life after the death of her fiancé, a pilot killed in Afghanistan, and Jackson Montgomery, a search and rescue pilot and single dad. The story explores themes of grief, healing, and finding love again, even after experiencing profound loss" ,
  photo:"book2.webp",
  price:"₹299",
  SoldOut:false
}
const data3={
  name:"Atomic Habits",
  type: "Atomic Habits -An Easy & Proven Way to Build Good Habits & Break Bad Ones. James Clear's book Atomic Habits states that big goals should not be the main focus of peoples' lives. It encourages readers to utilize frequent and repetitive actions and systems to help form invaluable habits that last life-long." ,
  photo:"book3.jpeg",
  price:"₹250",
  SoldOut:true
}
const App=()=>{
 return (
  <div class="content" style={{display:"flex",gap:"100px",border: "5px solid"}}>

    <Book data={data1}/>
    <Book data={data2}/>
    <Book data={data3}/>
  </div>
 );
};
export default App;
*/


/*
import Student from "./Student";
const studentData = [
{
  name: "Ravi",
  course: "btech",
  yearOfJoining: 2020,
  yearOfPassout: 2024,
},

{
  name: "Rani",
  course: "btech",
  yearOfJoining: 2019,
  yearOfPassout: 2023,
},

{
  name: "Raju",
  course: "btech",
  yearOfJoining: 2015,
  yearOfPassout: 2019,
},
]
function App() {
  /*return<div>{<Student studentData={studentData} />}</div>;
   return <div>
    {/*without map function
    {<Student studentData={studentData[0]}/>}
    {<Student studentData={studentData.at(-1)}/>}

    {/*with map function}
    {studentData.map((student) => (<Student studentData={student} key={student.name}/>))}
   </div>

};
export default App;
*/}


/*
import Product from "./Student";
const products = [{
  name: "Laptop",
  price: 1499,
},
{
  name: "mobile",
  price: 2599
},
{
  name: "earphones",
  price: 9999
}]
function App() {
  return <div>
    {products.map((details) => (<Product data={details}/>))}
  </div>

};
export default App;
*/


/*
import Count from "./Count";
const products = {

}
function App() {
  return (
    <>{<Count/>}</>
  );
};
export default App;
*/



/*
import Grandchild from "./Grandchild";
import Parent from "./Parent";
import Child from "./Child";
import { createContext } from "react";
//creating store
export const nameContext = createContext()
function App() {
  const name = "Ravi";
  return (
    <div>
      <Parent/>
        <Child/>
      {/*providing value phase*}
      <nameContext.Provider value ={name}>
        <Grandchild/>
      </nameContext.Provider>
    </div>
  );
 
};
export default App;
*/



import React from "react";
import { BrowserRouter,Routes,Route  } from "react-router-dom";
import Home from "./Home";
import About from './About';
import Contact from './Contact';
import User from "./User";
import NotFound from "./NotFound";
import Users from "./Users";
import NavBar from "./NavBar";
const App = () => {
  return (
    <BrowserRouter>
    <NavBar />
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/about' element={<About/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      <Route path='/user' element={<User/>}></Route>
      <Route path='*' element={<NotFound/>}></Route>
      <Route path='/user/:username' element={<Users/>}></Route>
      
      </Routes>
      </BrowserRouter>
  )
 

};
export default App;