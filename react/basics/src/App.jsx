/*
//pure React 
import React from "react";
const App = () => {
  const h1 = React.createElement("h1", {id: "main"},"Welcome Everyone!!");
  return h1;
};
export default App;


//import React from "react";
import Header from "./Header";
import { Footer } from "./Header";
import { Line } from "./Header";
const App = () => {
  return (
    <div>
      <Header/>
      //{calling the component}
      <Nature />
      <Nature />
      <Nature />
      <Nature />
      <Line/>
      <Footer/>
    </div>
  );
};

const Nature = () => {
  return (
    <div>
      <img src="nature1.jpeg" alt="Nature" />
      <p>Nature Picture</p>
      <p>Nature refers to the phenomena of the physical world, including living organisms and their interactions, as well as the non-living elements of the universe. It encompasses the natural world around us, including plants, animals, landscapes, and weather patterns. Nature can also be understood as the inherent character or constitution of something, or the way things are by their very nature. </p>
    </div>
  );
};
export default App;*/




import Nature from "./Nature";
const data1={
  name:"nature1",
  type:" Nature refers to the phenomena of the physical world, including living organisms and their interactions, as well as the non-living elements of the universe. It encompasses the natural world around us, including plants, animals, landscapes, and weather patterns. Nature can also be understood as the inherent character or constitution of something, or the way things are by their very nature.",
  photo:"nature1.jpeg"
}
const data2={
  name:"nature2",
  type: "Nature refers to the phenomena of the physical world, including living organisms and their interactions, as well as the non-living elements of the universe. It encompasses the natural world around us, including plants, animals, landscapes, and weather patterns. Nature can also be understood as the inherent character or constitution of something, or the way things are by their very nature." ,
   photo:"nature2.jpeg"
}
const App=()=>{
 return  (
  <div>
    <Nature data={data1}/>
    <Nature data={data2}/>
  </div>
 )
};
export default App;