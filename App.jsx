import React from 'react'
import Card from './assets/card'

const App = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-10 space-y-16">
      <div>
      <h1 className='font-bold p-6 border rounded-xl'>
          Vertical scroll
      </h1>

      {/* 🔹 Vertical Scroll Section */}
      <div className="h-[300px] overflow-y-auto bg-white p-6 rounded-xl shadow-lg">
        
        <div className="space-y-6">
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
           <Card />
          <Card />
          <Card />
          <Card />
        </div>
      </div>
      </div>

      <div>
      <h1 className='font-bold p-6 border rounded-xl'>
         Horizontal scroll
      </h1>
      <div className="overflow-x-auto bg-white p-6 rounded-xl shadow-lg">
        <div className="flex gap-6 w-max">
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
          <Card />
           <Card />
          <Card />
          <Card />
          <Card />
        </div>
      </div>
      </div>

    </div>
  )
}

export default App