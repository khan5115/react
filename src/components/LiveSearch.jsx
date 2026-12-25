import {useState, useMemo} from 'react';

const LiveSearch = () => {
  const employees = [
    { id: 1, name: "Rahul", role: "Developer" },
    { id: 2, name: "Priya", role: "Tester" },
    { id: 3, name: "Amit", role: "Designer" },
    { id: 4, name: "Sneha", role: "Developer" },
    { id: 5, name: "John", role: "Manager" }
  ];
  const [searchTerm, setSearchTerm] = useState("");
  const searchHandler = (e) => {
    setSearchTerm(e.target.value);
  }
  const filteredEmployees = useMemo(() => {
    return employees.filter(employee =>
      employee.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [searchTerm]);
  return (
    <div className="liveSearch" style={{display: "flex", flexDirection: "column", alignItems: "center"}}>
      <div className="searchInput">
        <input type="text" placeholder="Search Employee..." 
        style={{height: "30px", width: "200px", padding: "5px", borderRadius: "5px", border: "1px solid #ccc"}}
        onChange={searchHandler}
        />
      </div>
      <div className="employeeList" style={{marginTop: "20px"}}>
        {
          filteredEmployees.length > 0 ? filteredEmployees.map((employee) => {
            return (
              <div className="employeeItem" key={employee.id} style={{marginBottom: "10px"}}  >
                <p style={{textAlign: "left"}}>{employee.name} - {employee.role}</p>
              </div>
            )
          }) : <p>No employees found</p>
        }
      </div>
    </div>
  )
}
export default LiveSearch;
