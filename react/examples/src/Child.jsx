import Grandchild from "./Grandchild";
const Child = ({ name }) => {
    console.log("child got the name",name);
    return <div><h1>Child</h1></div>
}
export default Child;