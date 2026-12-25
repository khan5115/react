import {useState, useEffect, useMemo} from "react";

const LiveSearchWithApi = () => {
  const [userList, setUserList] = useState([]);
  const [searchItem, setSearchItem] = useState("");
  const [debounceSearch, setDebounceSearch] = useState(searchItem);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchHandler = (e) => {
    setSearchItem(e.target.value)
  }
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebounceSearch(searchItem);
    }, 1000)
    return () => clearTimeout(timer);
  }, [searchItem])
  useEffect(() => {
    const userData = async () => {
      try {
        setLoading(true);
        setError("");
        const response  = await fetch("https://api.devtoolsdaily.com/users/");
        if (!response.ok) {
            throw new Error("Failed to fetch user data");
        }
        const data = await response.json();
        setUserList(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
      
    }
    userData();
  },[]);
  const filteredUsers = useMemo(() => {
    return userList.filter(user => user.firstName.toLowerCase().includes(debounceSearch.toLowerCase()))
  }, [userList, debounceSearch]);
  console.log(filteredUsers);
  return (
    <>
      <div className="liveSearchWithAPI">
        <div className="searchInput">
            <input type="text" placeholder="Search user" 
            style={{height: "30px", width: "200px", padding: "5px", borderRadius: "5px", border: "1px solid #ccc"}}
            value={searchItem}
            onChange={searchHandler}
            />
        </div>
        {loading && <p>Loading...</p>}
        {error && <p>{error}</p>}

        { !loading && !error && (
          <div className="filteredUsers">
            {filteredUsers.length > 0 ? filteredUsers.map(user => (
              <div key={user.id}>
                <p>{user.firstName} {user.lastName}</p>
              </div>
          )) : <p>No users found.</p>}
          </div>
        )}
      </div>
    </>
  );
}
export default LiveSearchWithApi;
