import React, { useEffect, useState } from "react";
import PrayerTime from "./Components/PrayerTime";
import CityAndDateBar from "./Components/CityAndDateBar";

//! List of Egyptian cities
const citys = [
  { name: "القاهرة", value: "Cairo" },
  { name: "الجيزة", value: "Giza" },
  { name: "القليوبية", value: "Qalyubia" },
  { name: "الإسكندرية", value: "Alexandria" },
  { name: "البحيرة", value: "Beheira" },
  { name: "مطروح", value: "Matrouh" },
  { name: "دمياط", value: "Damietta" },
  { name: "الدقهلية", value: "Dakahlia" },
  { name: "كفر الشيخ", value: "Kafr El Sheikh" },
  { name: "الغربية", value: "Gharbia" },
  { name: "المنوفية", value: "Monufia" },
  { name: "الشرقية", value: "Sharqia" },
  { name: "بورسعيد", value: "Port Said" },
  { name: "الإسماعيلية", value: "Ismailia" },
  { name: "السويس", value: "Suez" },
  { name: "شمال سيناء", value: "North Sinai" },
  { name: "جنوب سيناء", value: "South Sinai" },
  { name: "بني سويف", value: "Beni Suef" },
  { name: "الفيوم", value: "Faiyum" },
  { name: "المنيا", value: "Minya" },
  { name: "أسيوط", value: "Assiut" },
  { name: "الوادي الجديد", value: "New Valley" },
  { name: "سوهاج", value: "Sohag" },
  { name: "قنا", value: "Qena" },
  { name: "الأقصر", value: "Luxor" },
  { name: "أسوان", value: "Aswan" },
  { name: "البحر الأحمر", value: "Red Sea Governorate" },
];

const App = () => {
  //! Date setup
  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleString("ar-EG", { month: "long" });
  const year = today.getFullYear();
  const formattedDate = `${day} ${month} ${year}`;

  //! State
  const [prayerTimes, setPrayerTimes] = useState({});
  const { Fajr, Dhuhr, Asr, Maghrib, Isha } = prayerTimes;
  const [selectedCity, setSelectedCity] = useState("Cairo");

  //! Handlers
  const handleCityChange = (e) => {
    setSelectedCity(e.target.value);
    console.log(e.target.value);
  };

  //! Helpers
  const toArabicDigits = (str) =>
    str.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);

  const formatTime = (time = "00:00") => {
    let [hours, minutes] = time.split(":").map(Number);
    const period = hours >= 12 ? "م" : "ص";
    hours = (hours % 12 || 12) < 10 ? `0${hours % 12 || 12}` : hours % 12 || 12;
    minutes = minutes < 10 ? `0${minutes}` : minutes;
    let formatted = `${hours}:${minutes} ${period}`;
    return toArabicDigits(formatted);
  };

  //! API Call
  const fetchPrayerData = async () => {
    try {
      const res = await fetch(
        `https://api.aladhan.com/v1/timingsByCity/${formattedDate}?country=EG&city=${selectedCity}`
      );
      const prayerData = await res.json();
      console.log(prayerData.data.timings);
      setPrayerTimes(prayerData.data.timings);
    } catch (error) {
      console.error("Error fetching prayer times:", error);
    }
  };
  useEffect(() => {
    fetchPrayerData();
  }, [selectedCity]);

  return (
    <section>
      <div className="overlay"></div>
      <div className="container">
        <h1>مواقيت الصلاة</h1>

        {/* Top Section */}
        <CityAndDateBar
          toArabicDigits={toArabicDigits}
          formattedDate={formattedDate}
          handleCityChange={handleCityChange}
          selectedCity={selectedCity}
          citys={citys}
        />

        {/* Bottom Section */}
        <PrayerTime name="الفجر" time={formatTime(Fajr)} />
        <PrayerTime name="الظهر" time={formatTime(Dhuhr)} />
        <PrayerTime name="العصر" time={formatTime(Asr)} />
        <PrayerTime name="المغرب" time={formatTime(Maghrib)} />
        <PrayerTime name="العشاء" time={formatTime(Isha)} />
      </div>
    </section>
  );
};

export default App;
