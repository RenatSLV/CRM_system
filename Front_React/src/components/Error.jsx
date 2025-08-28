function Error({
    value
}) {
    return (
        <>
            {value && (<div style={{backgroundColor: "#ffe5e5",padding: "10px",borderRadius: "5px",color: "#d9534f"}}>{value}</div>)}
        </>
        
    );
}

export default Error;