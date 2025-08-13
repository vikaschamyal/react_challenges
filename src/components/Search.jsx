import React, { useState } from 'react';
import cars from '../data/cars'; // Ensure path is correct

const Search = () => {
  const [data, setData] = useState(cars);
  const [search, setSearch] = useState('');

  const handleSearch = () => {
    const updatedList = cars.filter(car =>
      car.brand.toLowerCase().includes(search.toLowerCase())
    );
    setData(updatedList);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex gap-4 items-center mb-6">
          <input
            type="text"
            placeholder="Search for cars..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={handleSearch}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
          >
            Vroommm..
          </button>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {data.map((car) => (
            <div
              key={car.id}
              className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
            >
              <img
                src={car.image}
                alt={car.model}
                className="w-full h-48 object-cover rounded-md mb-3"
              />
              <h2 className="text-xl font-semibold text-gray-800">{car.brand}</h2>
              <p className="text-gray-600">
                {car.model} • {car.year} • ₹{car.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Search;


////Feature	Tailwind Class(es) Added
// Input + Button styling	px-4 py-2, focus:ring, hover:bg
// Card layout	grid, shadow-md, rounded-xl, hover:shadow
// Image fitting	object-cover, h-48, rounded-md
// Typography	text-xl, font-semibold, text-gray-600
// Layout padding & spacing	mx-auto, max-w-4xl, gap-6, py-10 