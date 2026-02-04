import React, { useState } from 'react';

export default function Calendar({ selectedDate, onDateChange, onClose }) {
  // Use the selectedDate to determine which month to show initially
  const [viewDate, setViewDate] = useState(new Date(selectedDate));
  
  const daysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const startDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1).getDay();
  
  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];

  const changeMonth = (e, offset) => {
    e.stopPropagation(); // Prevent closing when clicking arrows
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + offset, 1));
  };

  const handleDayClick = (day) => {
    // Correctly handle local date construction to avoid timezone shifts
    const d = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    const formatted = d.toLocaleDateString('en-CA'); // Returns YYYY-MM-DD
    onDateChange(formatted);
    onClose(); // Close the "package" after selection
  };

  const renderDays = () => {
    const totalDays = daysInMonth(viewDate.getFullYear(), viewDate.getMonth());
    const days = [];
    for (let i = 0; i < startDay; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }
    for (let d = 1; d <= totalDays; d++) {
      const dateStr = new Date(viewDate.getFullYear(), viewDate.getMonth(), d).toLocaleDateString('en-CA');
      const isSelected = selectedDate === dateStr;
      days.push(
        <div key={d} className={`calendar-day ${isSelected ? 'selected' : ''}`} onClick={() => handleDayClick(d)}>
          {d}
        </div>
      );
    }
    return days;
  };

  return (
    <div className="calendar-dropdown" onClick={(e) => e.stopPropagation()}>
      <div className="calendar-header">
        <div className="calendar-nav">
          <span className="nav-arrow" onClick={(e) => changeMonth(e, -1)}>◀</span>
          <span className="calendar-month-year">{monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}</span>
          <span className="nav-arrow" onClick={(e) => changeMonth(e, 1)}>▶</span>
        </div>
        <div className="calendar-weekdays">
          <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
        </div>
      </div>
      <div className="calendar-body">{renderDays()}</div>
    </div>
  );
}