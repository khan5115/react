import {useState, useMemo} from 'react';

const products = [
  {
    id: 1,
    name: "Laptop",
    price: 500,
    category: "electronics"
  },
  {
    id: 2,
    name: "Desktop",
    price: 600,
    category: "electronics"
  },{
    id: 3,
    name: "Mobile",
    price: 500,
    category: "electronics"
  },{
    id: 4,
    name: "Car",
    price: 10000,
    category: "vehicle"
  },{
    id: 5,
    name: "Bike",
    price: 5000,
    category: "vehicle"
  },{
    id: 6,
    name: "Bus",
    price: 20000,
    category: "vehicle"
  },{
    id: 7,
    name: "Apple",
    price: 5,
    category: "food"
  },{
    id: 8,
    name: "Fish",
    price: 50,
    category: "food"
  },
]
const ProductList = () => {
  const [productList, setProductList] = useState(products);
  const [nameFilter, setNameFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [count, setCount] = useState(0);
  const inputHandler = (e) => {
    setNameFilter(e.target.value.toLowerCase());
  }
  const changeHandler = (e) => {
    setCategoryFilter(e.target.value);
  } 
  const filteredProducts = useMemo(() => {
    return productList.filter(product => 
      product.name.toLowerCase().includes(nameFilter)
      && 
      (product.category.toLowerCase() === categoryFilter.toLocaleLowerCase() || 
        categoryFilter.toLowerCase() === "all"
      )
    )
  }, [productList, nameFilter, categoryFilter])
  
  return (
    <>
      <div className="counter">
        <button onClick={() => setCount(prev => prev+1)}>Count {count}</button>
      </div>
      <div className="filter">
        <div className="inputFilter">
          <input type="text" onChange={inputHandler} value={nameFilter}
          placeholder="Search by name..."
          />
        </div>
        <div className="categoryFilter">
          <select onChange={changeHandler} value={categoryFilter}>
            <option value="all">All</option>
            <option value="electronics">Electronics</option>
            <option value="vehicle">Vehicle</option>
            <option value="food">Food</option>
          </select>
        </div>
      </div>
      <div className="productList" style={{marginTop: "30px"}}>
        <table align='center'>
          <thead>
            <tr style={{border: "1px solid #ccc"}}>
              <th style={{paddingRight: "10px"}}>Product</th>
              <th style={{paddingRight: "10px"}}>Price</th>
              <th style={{paddingRight: "10px"}}>Category</th>
            </tr>
          </thead>
          <tbody>
        {
          filteredProducts.length > 0 ? filteredProducts.map(product => {
            return (
              <tr key={product.id} style={{border: "1px solid #ccc"}}>
                <td style={{textAlign: "left", paddingRight: "10px"}}>{product.name}</td>
                <td style={{textAlign: "left", paddingRight: "10px"}}>{product.price}</td>
                <td style={{textAlign: "left", paddingRight: "10px"}}>{product.category}</td>
              </tr>
            )
          }) : (<tr><td colSpan={3}>No product found.</td></tr>)
        }
          </tbody>
        </table>
      </div>
    </>
  );
}
export default ProductList;
