import {useState} from "react";

const UserList = () => {
  const users = Array.from({length: 50}, (_, index) => ({
    id: index + 1,
    name: `User${index + 1}`,
    email: `User${index+1}@gmail.com`,
    city: ["Delhi", "Mumbai", "kolkata", "Chennai", "Pune"][index % 5],
  }));
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const totalNavigation = Math.ceil(users.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  
  const prevNextHandler = (type) => {
    if (type === "next" && currentPage < totalNavigation) {
      setCurrentPage(prev => prev + 1);
    }
    if (type === "prev") {
      setCurrentPage(prev => prev - 1);
    }
  }
  const changeHandler = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  }
  const currentUsers = users.slice(startIndex, endIndex);
  console.log(currentUsers);
  return (
    <div>
      Select no of users per page: 
      <select value={itemsPerPage} onChange={changeHandler}>
        <option value="10">10</option>
        <option value="20">20</option>
        <option value="30">30</option>
      </select>
      <h2>User List</h2>
      {
        currentUsers.length > 0 && currentUsers.map((user, index) => {
          return (
            <div className="userInfo" key={user.id}>
              <div className="name">{user.name} - {user.email}</div>
            </div>
          ) 
        })
      }
      <div className="pagination">
        <button 
        disabled={currentPage === 1}
        onClick={() => prevNextHandler("prev")}>Previous</button>
        {
          Array.from({length: totalNavigation}, (_, index) => {
            return (
              <span key={index}
              onClick={() => setCurrentPage(index+1)} 
              style={{marginLeft: "5px", fontWeight: (currentPage === index+1) ? "bold": "normal"}}
              >
                {index+1}
              </span>
            )
          })
        }
        <button  disabled={currentPage === totalNavigation} style={{marginLeft: "5px"}}
        onClick={() => prevNextHandler("next")}>Next</button>
      </div>
      <div>Total records: {users.length}</div>
      <div>Page {currentPage} of {totalNavigation}</div>
    </div>
  );
}
export default UserList;
