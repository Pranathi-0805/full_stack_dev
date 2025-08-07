import Child from "./Child";
const Parent = ({ name }) => {
    console.log("parent",name);
    return <div><h1>Parent</h1></div>
};
export default Parent;