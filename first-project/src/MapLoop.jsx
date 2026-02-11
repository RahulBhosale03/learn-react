function MapLoop() {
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
            <h1>Loop in JSX with Map Function</h1>
            <table border="1">
                <thead>
                    <tr>
                        <td>Id</td>
                        <td>Name</td>
                        <td>Email</td>
                        <td>Age</td>
                    </tr>
                </thead>
                <tbody>
                    {
                        userData.map((user) => <tr>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                        </tr>)
                    }
                </tbody>
            </table>
        </div>
    )
}

export default MapLoop;