function UncontrolledCompo() {
    const handleForm=(event)=>{
        event.preventDefault();
        const user = document.querySelector("#user").value;
        const password = document.querySelector("#password").value;

        console.log(user,password)
    }
    return (
        <div>
            <h1>Form</h1>
            <form action="" method="post" onSubmit={handleForm}>
                <input type="text " id="user" placeholder="Enter name" />
                <br /><br />
                <input type="password" id="password" placeholder="Enter password" />
                <br /><br />
                <button>Submit</button>
            </form>
        </div>
    )
}

export default UncontrolledCompo;