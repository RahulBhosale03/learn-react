function App(){

    function callFun(){
        alert("Function is called")
    }

    return(
        <div>
            <h1>Event calling</h1>
            <button onClick={callFun}>onClick</button>
        </div>
    )
}
export default App