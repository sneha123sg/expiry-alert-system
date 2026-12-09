import axios from "axios";
import { useState, useEffect } from "react";

function Dashboard() {
  const [itemName, setItemName] = useState("");
  const [category, setCategory] = useState("Medicine");
  const [expiryDate, setExpiryDate] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  // Stores every item fetched from MongoDB
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [reminderDateTime, setReminderDateTime] = useState("");
  const [email, setEmail] = useState("");

  const fetchItems = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:5000/api/items", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("Fetched Items:", response.data);
      setItems(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addItem = async () => {
    console.log("clicked");
    if (!itemName || !expiryDate || !category) {
      alert("Please fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      console.log("clicked2");
      await axios.post("http://localhost:5000/api/items", 
        {
          itemName,
          category,
          expiryDate,
          reminderDateTime,
          email,
        }, 
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // After inserting, calls GET request again to refresh the table.Without this, new item wouldn't appear until page refresh.
      await fetchItems();

      // Clears item name textbox to add next new item
      setItemName("");
      setCategory("Medicine");
      setExpiryDate("");
      setReminderDateTime("");
      setEmail("");

      alert("Item Added Successfully");
    } catch (error) {
      console.log(error);
      alert("Error adding item");
    }
  };

  const deleteItem = async (id, itemName) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${itemName}"?`,
    );

    if (!confirmDelete) {
      return; // User clicked "No" (Cancel)
    }

    try {
      const token = localStorage.getItem("token");

      await axios.delete(`http://localhost:5000/api/items/${id}`,
        {
          headers:{
            Authorization:`Bearer ${token}`,
          },
        }
      );
      // Fetch updated list from database
      await fetchItems();
      alert("Item deleted successfully");
    } catch (error) {
      console.error(error);
      alert("Error deleting item");
    }
  };

  const updateItem = async () => {
    if (!itemName || !category || !expiryDate || !reminderDateTime || !email) {
      alert("Please fill all fields");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.put(`http://localhost:5000/api/items/${editingId}`, 
        {
          itemName,
          category,
          expiryDate,
          reminderDateTime,
          email,
        }, {
          headers: {
            Authorization:`Bearer ${token}`,
          },
        }
      );
      alert("Item Updated Successfully");

      // Refresh table
      await fetchItems();

      // Reset form
      setEditingId(null);
      setItemName("");
      setCategory("Medicine");
      setExpiryDate("");
      setReminderDateTime("");
      setEmail("");
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || "Error updating item");
    }
  };

  // Runs only once because dependency array is empty.
  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      items.forEach((item) => {
        if (!item.reminderDateTime) return;
        const now = new Date();
        const reminder = new Date(item.reminderDateTime);
        if (now >= reminder && !localStorage.getItem(item._id)) {
          alert(
            `🔔 Reminder!\n\n${item.itemName} expires on ${item.expiryDate}`,
          );
          localStorage.setItem(item._id, "shown");
        }
      });
    }, 60000);
    return () => clearInterval(interval);
  }, [items]);

  const calculateDaysLeft = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    // expiry - today gives milliseconds.
    // Then divide by 1000 (milliseconds → seconds)
    // 60 (seconds → minutes)
    // 60 (minutes → hours)
    // 24 (hours → days)
    // Finally Math.ceil() rounds upward.
    // Example -> 6.2 days becomes 7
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
      <h1
        className="text-center mb-4"
        style={{ color: "#001f3f", fontWeight: "750px", fontSize: "2.85rem" }}
      >
        Expiry Alert Dashboard
      </h1>
      <br />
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
      <br />
      <hr />
      <br />
      <h2 style={{ textAlign: "center", fontSize: "2rem", color: "#001f3f" }}>
        Add New Items...
      </h2>
      <br />
      <h4>Product Name</h4>
      <input
        className="form-control"
        type="text"
        placeholder="Item Name"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
        required="true"
      />
      <br /> <br />
      <h4>Category 📦</h4>
      <select
        className="form-select"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required="true"
      >
        <option value="Medicine">💊 Medicine</option>
        <option value="Grocery">🛒 Grocery</option>
        <option value="Cosmetic">💄 Cosmetic</option>
      </select>
      <br /> <br />
      <h4>Set Expiry Date</h4>
      <input
        className="form-control"
        type="date"
        value={expiryDate}
        onChange={(e) => setExpiryDate(e.target.value)}
      />
      <br /> <br />
      <h4>Reminder Date & Time ⏰</h4>
      <input
        className="form-control"
        type="datetime-local"
        value={reminderDateTime}
        onChange={(e) => setReminderDateTime(e.target.value)}
      />
      <br /> <br />
      <h4>Email</h4>
      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="form-control"
      />
      <br /> <br />
      <button
        className="btn btn-primary"
        onClick={editingId ? updateItem : addItem}
      >
        {editingId ? "Update Item" : "Add Item"}
      </button>
      <br /> <br />
      <hr />
      <br />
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
      <h3>Filter by Category</h3>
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
      <br />
      <hr />
      <br />
      <table className="table table-striped table-bordered">
        <thead>
          <tr>
            <th>Item</th>
            <th>Category</th>
            <th>gmail</th>
            <th>Expiry Date</th>
            <th>Days Left</th>
            <th>Alarm</th>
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
              <tr key={item._id}>
                <td>{item.itemName}</td>
                <td>{item.category}</td>
                <td>{item.email}</td>
                <td>{new Date(item.expiryDate).toLocaleDateString()}</td>
                <td>{calculateDaysLeft(item.expiryDate)}</td>
                <td>
                  {item.notified
                    ? "Alarm Notified"
                    : new Date(item.reminderDateTime).toLocaleString("en-US", {
                        hour12: true,
                      })}
                </td>
                <td>
                  {calculateDaysLeft(item.expiryDate) < 0
                    ? "Expired"
                    : calculateDaysLeft(item.expiryDate) <= 7
                      ? "Expiring Soon"
                      : "Safe"}
                </td>

                <td>
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      className="btn btn-danger btn-sm"
                      // Every document in MongoDB has a unique _id
                      // The backend deletes the document using this _id, not its position in the table.
                      onClick={() => deleteItem(item._id, item.itemName)}
                    >
                      Delete
                    </button>

                    <button
                      className="btn btn-warning btn-sm"
                      onClick={() => {
                        setEditingId(item._id);
                        setItemName(item.itemName);
                        setCategory(item.category);
                        setExpiryDate(item.expiryDate.split("T")[0]);
                        setReminderDateTime("");
                        setEmail(item.email);
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
