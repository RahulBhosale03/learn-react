import User1 from "./ReuseCompo_User";

function ReuseCompo1() {
    const userData = [
        {
            name: 'Rahul',
            age: 23,
            email: 'rahul03@gmail.com',
            id: 1
        },
        {
            name: 'Kiran',
            age: 23,
            email: 'kiran02@gmail.com',
            id: 2
        },
        {
            name: 'faisal',
            age: 23,
            email: 'faisal04@gmail.com',
            id: 3
        }
    ]
    return (
        <div>
            <h1>Reuse Component in loop</h1>
           {
            userData.map((user)=>(
                <div key={user.id}>
                    <User1 data={user}/>
                </div>
            ))
        }
        </div>
    )
}

export default ReuseCompo1;