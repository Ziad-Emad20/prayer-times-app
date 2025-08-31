import React from 'react'

const PrayerTime = ({name,time}) => {
  return (
     <>
     <div className="prayer-container">
        <p className="prayer-name">{name}</p>
        <p className="prayer-time">{time}</p>
     </div>
     </>
  )
}

export default PrayerTime