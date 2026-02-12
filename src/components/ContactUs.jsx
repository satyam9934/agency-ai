import React from "react";
import { Title } from "./Title";
import assets from "../assets/assets";
import toast from "react-hot-toast";

export const ContactUs = () => {


  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    formData.append("access_key", "1e0aab60-30eb-470e-84dc-a85243df5fe3");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
  
      const data = await response.json();
      
      if(data.success){
        toast.success('Thank you for submission!')
        event.target.reset();
      } else {
        toast.error('data.message')
  
      }
    } catch (error) {
      toast.error(error.message)
    }

 

  };

  return (
    <div
      id="contact-us"
      className="flex flex-col items-center gap-7 px-4 sm:px-12 lg:px-24 xl:px-40 pt-30 text-gray-700 dark:text-white"
    >
      <Title
        title="Reach out to us"
        desc="From strategy to execution, we craft digital solutions that move your business forward."
      />

      <form onSubmit={onSubmit} className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full">
        {/* Name */}
        <div>
          <p className="mb-2 text-sm font-medium text-gray-800">Your name</p>
          <div className="flex items-center gap-2 px-3 rounded-lg border border-gray-300">
            <img src={assets.person_icon} alt="" className="w-4 h-4" />
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              required
              className="w-full p-3 text-sm outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <p className="mb-2 text-sm font-medium text-gray-800">Email id</p>
          <div className="flex items-center gap-2 px-3 rounded-lg border border-gray-300">
            <img src={assets.email_icon} alt="" className="w-4 h-4" />
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              className="w-full p-3 text-sm outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium text-gray-800">Message</p>
          <textarea
            name="message"
            placeholder="Enter your message"
            rows="4"
            required
            className="w-full p-3 text-sm outline-none border border-gray-300 rounded-lg resize-none"
          />
        </div>

        {/* Button */}
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="inline-flex items-center gap-2 bg-[#4F46E5] text-white text-sm font-medium px-6 py-3 rounded-full hover:bg-[#4338CA] transition"
          >
            Submit <img src={assets.arrow_icon} alt="" />
          </button>
        </div>
      </form>
    </div>
  );
};
