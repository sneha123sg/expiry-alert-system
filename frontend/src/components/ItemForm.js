import React, { useState } from "react";

function ItemForm() {
  const [formData, setFormData] = useState({
    itemName: "",
    category: "",
    expiryDate: "",
    email: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/items/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    alert("Item added!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Name"
        onChange={(e) => setFormData({ ...formData, itemName: e.target.value })}
      />
      <input
        type="date"
        onChange={(e) =>
          setFormData({ ...formData, expiryDate: e.target.value })
        }
      />
      <input
        type="email"
        placeholder="Email"
        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
      />
      <button type="submit">Add Item</button>
    </form>
  );
}
export default ItemForm;
