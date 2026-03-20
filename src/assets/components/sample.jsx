const StudentList=()=>{
    const Student=['Joel','Darvin','Godson']
    return(
        <div className="">
            <ul>
                {
                    Student.map((Students,index)=>(
                        <li key={Students}>{Students}</li>
                    ))
                }
            </ul>
        </div>
    )
}
export default StudentList