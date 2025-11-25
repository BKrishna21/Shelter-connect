import React from "react";

const ShelterCard = ({ shelter, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300 flex flex-col justify-between">
      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-2">{shelter.title}</h2>
        <p className="text-gray-700 mb-1"><span className="font-semibold">Location:</span> {shelter.location?.address}</p>
        <p className="text-gray-700 mb-1"><span className="font-semibold">Capacity:</span> {shelter.capacity}</p>
        <p className="text-gray-700 mb-1"><span className="font-semibold">Availability:</span> {shelter.availability ? "Available" : "Full"}</p>
        <p className="text-gray-700 mb-1"><span className="font-semibold">Rules:</span> {shelter.rules}</p>
        {shelter.description && (
          <p className="text-gray-600 mt-2">{shelter.description}</p>
        )}
      </div>

      <div className="mt-4 flex gap-3">
        <button
          onClick={onEdit}
          className="flex-1 px-4 py-2 bg-yellow-400 text-white rounded-lg shadow hover:bg-yellow-500 transition"
        >
          Edit
        </button>
        <button
          onClick={onDelete}
          className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ShelterCard;
