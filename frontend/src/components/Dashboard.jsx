import axios from "axios";
import { useState, useEffect } from "react";

function Dashboard() {
  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState("Medicine");
  const [expiryDate, setExpiryDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [items, setItems] = useState([]);
  const fetchItems = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/items");

      setItems(response.data);
    } catch (error) {
      console.log(error);
    }
  };
  const addItem = async () => {
    console.log("clicked");
    if (!itemName || !expiryDate) {
      alert("Please fill all fields");
      return;
    }

    try {
      console.log("clicked2");

      await axios.post("http://localhost:5000/api/items", {
        itemName,
        category,
        expiryDate,
      });

      fetchItems();

      setItemName("");
      setCategory("Medicine");
      setExpiryDate("");

      alert("Item Added Successfully");
    } catch (error) {
      console.log(error);
      alert("Error adding item");
    }
  };

  const deleteItem = (index) => {
    const updatedItems = items.filter((_, i) => i !== index);
    setItems(updatedItems);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const calculateDaysLeft = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);

    return Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
  };
  const totalItems = items.length;

  const safeItems = items.filter(
    (item) => calculateDaysLeft(item.expiryDate) > 7,
  ).length;

  const expiringSoonItems = items.filter((item) => {
    const days = calculateDaysLeft(item.expiryDate);
    return days >= 0 && days <= 7;
  }).length;

  const expiredItems = items.filter(
    (item) => calculateDaysLeft(item.expiryDate) < 0,
  ).length;
  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Expiry Alert Dashboard</h1>

      <div className="row mb-4">
        <div className="col">
          <div className="card p-3 ">
            <h5>Total Items</h5>
            <h3>{totalItems}</h3>
          </div>
        </div>

        <div className="col">
          <div className="card  p-3 bg-success text-white">
            <h5>Safe</h5>
            <h3>{safeItems}</h3>
          </div>
        </div>

        <div className="col">
          <div className="card p-3 bg-warning">
            <h5>Expiring Soon</h5>
            <h3>{expiringSoonItems}</h3>
          </div>
        </div>

        <div className="col">
          <div className="card p-3 bg-danger text-white">
            <h5>Expired</h5>
            <h3>{expiredItems}</h3>
          </div>
        </div>
      </div>
      <hr />

      <h3>Add New Item</h3>
      <input
        className="form-control"
        type="text"
        placeholder="Item Name"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
      />

      <br />
      <br />

      <br />
      <br />

      <select
        className="form-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>Medicine</option>
        <option>Grocery</option>
        <option>Cosmetic</option>
      </select>

      <br />
      <br />

      <input
        className="form-control"
        type="date"
        value={expiryDate}
        onChange={(e) => setExpiryDate(e.target.value)}
      />
      <br />
      <br />

      <button className="btn btn-primary" onClick={addItem}>
        Add Item
      </button>

      <hr />

      <h3>Search Items</h3>

      <input
        className="form-control"
        type="text"
        placeholder="Search Items"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <h3>Filter Category</h3>
      <select
        className="form-select"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Medicine</option>
        <option>Grocery</option>
        <option>Cosmetic</option>
      </select>

      <hr />

      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>Expiry Date</th>
            <th>Days Left</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {items
            .filter((item) =>
              item.itemName.toLowerCase().includes(search.toLowerCase()),
            )
            .filter((item) =>
              filter === "All" ? true : item.category === filter,
            )
            .map((item, index) => (
              <tr key={index}>
                <td>{item.itemName}</td>
                <td>{item.category}</td>
                <td>{item.expiryDate}</td>
                <td>{calculateDaysLeft(item.expiryDate)}</td>
                <td>
                  {calculateDaysLeft(item.expiryDate) < 0
                    ? "Expired"
                    : calculateDaysLeft(item.expiryDate) <= 7
                      ? "Expiring Soon"
                      : "Safe"}
                </td>

                <td>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => deleteItem(index)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
