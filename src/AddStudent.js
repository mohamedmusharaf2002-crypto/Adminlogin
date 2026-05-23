import { useState, useEffect } from "react";
import "./AddStudent.css";

function AddStudent() {

  const [name, setName] = useState("");
  const [paid, setPaid] = useState("");
  const [pending, setPending] = useState("");
  const [fully, setFully] = useState("");
  const [date, setDate] = useState("");

  const [data, setData] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchData = () => {

    fetch("http://localhost:5000/projects", {
      method: "GET",
    })

      .then((res) => res.json())

      .then((res) => {

        console.log(res);

        if (res.data) {
          setData(res.data);
        } else {
          setData([]);
        }

      })

      .catch((err) => {

        console.log(err);
        setData([]);

      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = () => {

    if (!name || !paid || !pending || !fully || !date) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {

      fetch(`http://localhost:5000/projects/${editId}`, {

        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          paid,
          pending,
          fully,
          date,
        }),

      })

        .then((res) => res.json())

        .then(() => {

          alert("Updated Successfully");

          setEditId(null);

          setName("");
          setPaid("");
          setPending("");
          setFully("");
          setDate("");

          fetchData();

        })

        .catch((err) => console.log(err));

    }

    else {

      fetch("http://localhost:5000/projects", {

        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name,
          paid,
          pending,
          fully,
          date,
        }),

      })

        .then((res) => res.json())

        .then(() => {

          alert("Added Successfully");

          setName("");
          setPaid("");
          setPending("");
          setFully("");
          setDate("");

          fetchData();

        })

        .catch((err) => console.log(err));
    }
  };




  const handleDelete = (_id) => {

    fetch(`http://localhost:5000/projects/${_id}`, {

      method: "DELETE",

    })

      .then((res) => res.json())

      .then(() => {

        alert("Deleted Successfully");

        fetchData();

      })

      .catch((err) => {

        console.log(err);

        alert("Delete failed");

      });
  };



  const handleEdit = (item) => {

    setName(item.name);
    setPaid(item.paid);
    setPending(item.pending);
    setFully(item.fully);
    setDate(item.date);

    setEditId(item._id);
  };




  return (

    <div className="addstudent">

      <h1>Add Student</h1>

      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Paid"
        value={paid}
        onChange={(e) => setPaid(e.target.value)}
      />

      <input
        type="text"
        placeholder="Pending"
        value={pending}
        onChange={(e) => setPending(e.target.value)}
      />

      <input
        type="text"
        placeholder="Fully"
        value={fully}
        onChange={(e) => setFully(e.target.value)}
      />

      <input
        type="text"
        placeholder="Date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <button type="Submit" onClick={handleSubmit} className="your-btn-styles">
  {editId ? "Update" : "Add"}
</button>



      <table border="1">

        <thead>

          <tr>
            <th>Name</th>
            <th>Paid</th>
            <th>Pending</th>
            <th>Fully</th>
            <th>Date</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

    <tr>
      <td>Ahmed</td>
      <td>₹5000</td>
      <td>₹2000</td>
      <td>No</td>
      <td>11-05-2026</td>
      <td>
        <button class="btn-edit">Edit</button>
        <button class="btn-delete">Delete</button>
      </td>
    </tr>

    <tr>
      <td>Zayn</td>
      <td>₹7000</td>
      <td>₹0</td>
      <td>Yes</td>
      <td>11-05-2026</td>
      <td>
        <button class="btn-edit">Edit</button>
        <button class="btn-delete">Delete</button>
      </td>
    </tr>

    <tr>
      <td>Madan</td>
      <td>₹6000</td>
      <td>₹1000</td>
      <td>No</td>
      <td>11-05-2026</td>
      <td>
        <button class="btn-edit">Edit</button>
        <button class="btn-delete">Delete</button>
      </td>
    </tr>

    <tr>
      <td>Mani</td>
      <td>₹7000</td>
      <td>₹0</td>
      <td>Yes</td>
      <td>11-05-2026</td>
      <td>
        <button class="btn-edit">Edit</button>
        <button class="btn-delete">Delete</button>
      </td>
    </tr>

    <tr>
      <td>Robert</td>
      <td>₹7000</td>
      <td>₹0</td>
      <td>Yes</td>
      <td>11-05-2026</td>
      <td>
        <button class="btn-edit">Edit</button>
        <button class="btn-delete">Delete</button>
      </td>
    </tr>

          {data && data.length > 0 ? (

            data.map((item) => (

              <tr key={item._id}>

                <td>{item.name}</td>
                <td>{item.paid}</td>
                <td>{item.pending}</td>
                <td>{item.fully}</td>
                <td>{item.date}</td>

                <td>

                  <button
            className="btn-edit"
            onClick={() => handleEdit(item)}
          >
            Edit
          </button>

          <button
            className="btn-delete"
            onClick={() => handleDelete(item._id)}
          >
            Delete
          </button>

                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="6">No Data Found</td>
            </tr>

          )}

        </tbody>

      </table>

    </div>
  );
}

export default AddStudent;