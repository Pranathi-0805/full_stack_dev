const Nature=(props)=>{
    console.log(props);
    return (
        <div>
            <img src={props.data.photo} alt="error" height="200px" width="200px"/>
            <h2>{props.data.name}</h2>
            <p>{props.data.type}</p>
        </div>
    )
}
export default Nature;