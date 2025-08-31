import React  from "react";

const CityAndDateBar = ({toArabicDigits, formattedDate, handleCityChange, citys, selectedCity}) => {
  return (
    <>
      <div className="sec-top">
            <div className="sec-top-right">
              <h2>المدينة</h2>
              <select name="city" id="city" onChange={handleCityChange} value={selectedCity}>
                {citys.map((city) => (
                  <option key={city.value} value={city.value}>
                    {city.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="sec-top-left">
              <h2>التاريخ</h2>
              <p>{toArabicDigits(formattedDate)}</p>
            </div>
          </div>
    </>
  );
};

export default CityAndDateBar;
