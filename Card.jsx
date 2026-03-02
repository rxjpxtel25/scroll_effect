import React from 'react'

const Card = () => {
  return (
    <div className="bg-white border rounded-lg p-6 ">
      <h1 className="text-lg font-semibold mb-2">
        This is Heading
      </h1>
      <p className="text-gray-600 mb-4 text-sm">
        Lorem ipsum dolor sit amet consectetur adipisicing elit.
      </p>
      <button className="bg-black text-white px-4 py-2 rounded">
        Submit
      </button>
    </div>
  )
}

export default Card