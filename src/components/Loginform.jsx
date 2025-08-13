import React, { useState } from 'react';

const Loginform = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleclick = (e) => {
    e.preventDefault();

    const { name, email, phone } = formData;

    // Basic validation
    if (!name || !email || !phone) {
      alert('All fields are required!');
      return;
    }

    if (!email.includes('')) {
      alert('Please enter a valid email!');
      return;
    }

    // if (phone.length !== 10) {
    //   alert('Phone number must be 10 digits!');
    //   return;
    // }

    alert('Form submitted successfully!');
    console.log(formData);
  };

  return (

    <form onSubmit={handleclick} className="flex flex-col gap-4 w-80 mx-auto p-6 border rounded-md shadow-md mt-10">
        <h2>FORM VALIDATION</h2>
      <label className="font-semibold">Name</label>
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        className="border px-3 py-2 rounded"
      />

      <label className="font-semibold">Email</label>
      <input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        className="border px-3 py-2 rounded"
      />

      <label className="font-semibold">Phone No</label>
      <input
        type="number"
        name="phone"
        value={formData.phone}
        onChange={handleChange}
        className="border px-3 py-2 rounded"
      />

      <button
        type="submit"
        className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
      >
        Submit Form
      </button>
      
    </form>
  );
};

export default Loginform;
