import React, { useState, useEffect } from 'react';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [cupsToday, setCupsToday] = useState(0);
  const [allCoffeeData, setAllCoffeeData] = useState({});
  const [loading, setLoading] = useState(false);

  // Load data for the selected date
  useEffect(() => {
    loadCoffeeData(selectedDate);
  }, [selectedDate]);

  // Load all coffee data on mount
  useEffect(() => {
    loadAllCoffeeData();
  }, []);

  const loadCoffeeData = async (date) => {
    try {
      setLoading(true);
      const response = await fetch(`/api/coffee/${date}`);
      const data = await response.json();
      setCupsToday(data.cups || 0);
    } catch (error) {
      console.error('Error loading coffee data:', error);
      setCupsToday(0);
    } finally {
      setLoading(false);
    }
  };

  const loadAllCoffeeData = async () => {
    try {
      const response = await fetch('/api/coffee');
      const data = await response.json();
      setAllCoffeeData(data);
    } catch (error) {
      console.error('Error loading all coffee data:', error);
    }
  };

  const handleIncrement = async () => {
    try {
      const response = await fetch(`/api/coffee/${selectedDate}/increment`, {
        method: 'POST',
      });
      const data = await response.json();
      setCupsToday(data.cups);
      setAllCoffeeData((prev) => ({
        ...prev,
        [selectedDate]: data.cups,
      }));
    } catch (error) {
      console.error('Error incrementing coffee:', error);
    }
  };

  const getLocalDateString = (utcDateString) => {
    const [year, month, day] = utcDateString.split('-');
    const utcDate = new Date(Date.UTC(year, month - 1, day));
    return utcDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  // Get sorted dates with coffee data
  const dates = Object.keys(allCoffeeData)
    .sort()
    .reverse();

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">☕ Coffee Tracker</h1>

        {/* Main Section */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          {/* Date Picker */}
          <div className="mb-8">
            <label className="block text-gray-700 font-semibold mb-2">Select Date:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-600"
            />
          </div>

          {/* Display Section */}
          <div className="text-center">
            <p className="text-gray-600 text-sm mb-2">
              {getLocalDateString(selectedDate)}
            </p>
            <p className="text-6xl font-bold text-amber-900 my-4">{cupsToday}</p>
            <p className="text-gray-600 text-sm mb-4">cups</p>
            <button
              onClick={handleIncrement}
              disabled={loading}
              className="bg-amber-700 hover:bg-amber-800 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-md transition-colors"
            >
              +1 Cup
            </button>
          </div>
        </div>

        {/* History Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">History</h2>
          {dates.length === 0 ? (
            <p className="text-gray-400 text-center">No coffee data yet. Start tracking!</p>
          ) : (
            <div className="space-y-2">
              {dates.map((date) => (
                <div
                  key={date}
                  onClick={() => setSelectedDate(date)}
                  className={`flex justify-between items-center p-3 rounded-md cursor-pointer transition-colors ${
                    date === selectedDate
                      ? 'bg-green-100'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <span className="text-gray-700 text-sm">
                    {getLocalDateString(date)}
                  </span>
                  <span className="font-bold text-amber-800 text-lg">
                    {allCoffeeData[date]} cups
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
