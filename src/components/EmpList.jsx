import { useEffect, useState } from "react";
import { getEmps, deleteEmp, updateEmp } from "../Services/EmpService";
function EmpList() {
    //get Employees
    const [emps, setEmps] = useState([]);
    //update Employee
    const[id,setId]=useState("")
    const[name,setName]=useState("")
    const[desg,setDesg]=useState("")
    const[salary,setSalary]=useState("")

    const[isEditing,setEditing]=useState(false)
    //getemp function
    const loadEmps = () => {
        getEmps()
            .then(res => setEmps(res.data))
            .catch(error => console.error(error));
    };
    //delete emp
    const deleteEmployee = (id) => {
    deleteEmp(id)
        .then(() => {
            alert("Employee Deleted Successfully");
            loadEmps(); 
        })
        .catch(error => console.error(error));
    };

    useEffect(() => {
        loadEmps();
    }, []);
    
    //load emp data into states
    const editEmp=(emp)=>{
        setId(emp.id);
        setName(emp.name);
        setDesg(emp.desg);
        setSalary(emp.salary);
        setEditing(true);
    };
    //update emp
    const updateEmployee=(e)=>{
        e.preventDefault();
        const updatedEmp={
            id:id,
            name:name,
            desg:desg,
            salary:salary
        };
        updateEmp(id,updatedEmp)
            .then(()=>{
                alert("Updated Successfully")
            setEditing(false);
            loadEmps();
            })
    }
    
    return (
        <div>
            <h2>Employee List</h2>
            
                {/**Update form**/}
                {isEditing &&(
                    <form onSubmit={updateEmployee}>
                        <h3>Update Employee</h3>
                        <input type="text" value={name}
                        placeholder="Name"
                        onChange={(e)=>setName(e.target.value)}/><br />
                        <input type="text" value={desg}
                        placeholder="Designation"
                        onChange={(e)=>setDesg(e.target.value)}/><br />
                        <input type="number" value={salary}
                        placeholder="Salary"
                        onChange={(e)=>setSalary(e.target.value)}/><br />

                        <button type="submit">Update</button> <br/>
                    </form>
                )}
            
            <table border="1" cellPadding="20">
                <thead>
                    <tr>
                        <th>Id</th>
                        <th>Name</th>
                        <th>Designation</th>
                        <th>Salary</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        emps.map(e => (
                            <tr key={e.id}>
                                <td>{e.id}</td>
                                <td>{e.name}</td>
                                <td>{e.desg}</td>
                                <td>{e.salary}</td>
                                <td>
                                    <button onClick={() =>editEmp(e)}>Update</button>
 || 
                                    <button onClick={() => deleteEmployee(e.id)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>

            </table>
        </div>
    );
}

export default EmpList;