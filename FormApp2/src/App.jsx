import React from "react";
import { useState } from "react";

const App = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "India",
    streetAddress: "",
    State: "",
    city: "",
    zipCode: "",
    comments: false,
    candidates: false,
    offers: false,
    pushNotification: "everything"
  });

  function ChangeHandler(event) {
    const { name, value, type, checked } = event.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  }

  function submitHandler(event) {
    event.preventDefault();
    console.log("Form submitted:", formData);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <form
        onSubmit={submitHandler}
        className="w-full max-w-lg bg-white/80 backdrop-blur-md shadow-2xl rounded-2xl px-8 py-10 flex flex-col gap-6 border border-gray-200"
      >
        <h2 className="text-3xl font-bold text-center text-blue-700 mb-2 drop-shadow">Contact Form</h2>
        <p className="text-center text-gray-600 mb-4">Fill out the form below to get in touch!</p>
        
        <div className="flex flex-col gap-2">
          <label htmlFor="firstName" className="font-medium text-gray-700">First Name</label>
          <input
            type="text"
            name="firstName"
            id="firstName"
            placeholder="Enter your first name"
            value={formData.firstName}
            onChange={ChangeHandler}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition bg-white"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="lastName" className="font-medium text-gray-700">Last Name</label>
          <input
            type="text"
            name="lastName"
            id="lastName"
            placeholder="Enter your last name"
            value={formData.lastName}
            onChange={ChangeHandler}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition bg-white"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="font-medium text-gray-700">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={ChangeHandler}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition bg-white"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="country" className="font-medium text-gray-700">Country</label>
          <select
            name="country"
            id="country"
            value={formData.country}
            onChange={ChangeHandler}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition bg-white"
          >
            <option value="USA">USA</option>
            <option value="Canada">Canada</option>
            <option value="UK">UK</option>
            <option value="Australia">Australia</option>
            <option value="India">India</option>
            <option value="Other">Other</option>
            <option value="None">None</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="streetAddress" className="font-medium text-gray-700">Street Address</label>
          <input
            type="text"
            name="streetAddress"
            id="streetAddress"
            placeholder="Enter your street address"
            value={formData.streetAddress}
            onChange={ChangeHandler}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition bg-white"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="State" className="font-medium text-gray-700">State</label>
          <input
            type="text"
            name="State"
            id="State"
            placeholder="Enter your state"
            value={formData.State}
            onChange={ChangeHandler}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition bg-white"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="city" className="font-medium text-gray-700">City</label>
          <input
            type="text"
            name="city"
            id="city"
            placeholder="Enter your city"
            value={formData.city}
            onChange={ChangeHandler}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition bg-white"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="zipCode" className="font-medium text-gray-700">Zip Code</label>
          <input
            type="text"
            name="zipCode"
            id="zipCode"
            placeholder="Enter your zip code"
            value={formData.zipCode}
            onChange={ChangeHandler}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400 transition bg-white"
          />
        </div>

        <fieldset className="border border-gray-200 rounded-lg px-4 py-2 bg-white/60">
          <legend className="px-2 text-blue-500 font-semibold">By Email</legend>
          <div className="flex flex-col gap-4 mt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="comments"
                id="comments"
                checked={formData.comments}
                onChange={ChangeHandler}
                className="accent-blue-500"
              />
              <span>
                <span className="font-medium">Comments</span>
                <p className="text-xs text-gray-500">Get notified when someone comments on a posting</p>
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="candidates"
                id="candidates"
                checked={formData.candidates}
                onChange={ChangeHandler}
                className="accent-blue-500"
              />
              <span>
                <span className="font-medium">Candidates</span>
                <p className="text-xs text-gray-500">Get notified when someone applies for a job</p>
              </span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="offers"
                id="offers"
                checked={formData.offers}
                onChange={ChangeHandler}
                className="accent-blue-500"
              />
              <span>
                <span className="font-medium">Offers</span>
                <p className="text-xs text-gray-500">Get notified when someone makes a job offer</p>
              </span>
            </label>
          </div>
        </fieldset>

        <fieldset className="border border-gray-200 rounded-lg px-4 py-2 bg-white/60">
          <legend className="px-2 text-blue-500 font-semibold">Push Notification</legend>
          <p className="text-xs text-gray-500 mb-2">These are delivered via SMS to your mobile phone.</p>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                id="pushEverything"
                name="pushNotification"
                value="everything"
                checked={formData.pushNotification === "everything"}
                onChange={ChangeHandler}
                className="accent-purple-500"
              />
              <span className="font-medium">Everything</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                id="pushEmail"
                name="pushNotification"
                value="Same as Email"
                checked={formData.pushNotification === "Same as Email"}
                onChange={ChangeHandler}
                className="accent-purple-500"
              />
              <span className="font-medium">Same as Email</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                id="pushNothing"
                name="pushNotification"
                value="No push notification"
                checked={formData.pushNotification === "No push notification"}
                onChange={ChangeHandler}
                className="accent-purple-500"
              />
              <span className="font-medium">No push notification</span>
            </label>
          </div>
        </fieldset>

        <button className="w-full px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition shadow mt-4">
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;
