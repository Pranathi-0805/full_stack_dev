const Book=(props)=>{
    console.log(props);
    return (
        <div>
            <img src={props.data.photo} alt="error" height="200px" width="200px"/>
            <h2>{props.data.name}</h2>
            <p>{props.data.type}</p>
            <p>{props.data.price}</p>
            <button>{props.data.SoldOut}</button>
        </div>
    );
};
export default Book;