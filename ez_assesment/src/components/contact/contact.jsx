import React from "react"

import './Contact.css'
import Swal from 'sweetalert2'

const Contact = () => {
  const onSubmit = async (event) => {
    event.preventDefault();

    const formData = new FormData(event.target);

   
    const email = formData.get("email");
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      Swal.fire({
        title: "Invalid Email!",
        text: "Please enter a valid email address.",
        icon: "error",
      });
      return;
    }

   
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: json,
        }
      );

      
     const result = await response.json(); 

    console.log("API Response:", result);

    if (response.ok) { 
      Swal.fire({
        title: "Form Submitted!",
        text: "Your form was successfully sent.",
        icon: "success",
      });
      event.target.reset();
      } else {
        Swal.fire({
          title: "Error!",
          text: "Something went wrong. Please try again.",
          icon: "error",
        });
      }
    } catch (error) {
      Swal.fire({
        title: "Network Error!",
        text: "Please check your internet connection.",
        icon: "error",
      });
    }
  };
    return (
        <section className="contact">
            <form onSubmit={onSubmit}>
                <h2>Contact Form</h2>
                <div className="input-box">
                    <label>Full Name</label>
                    <input type="text" className="field" placeholder='Enter your Name' name='name' required />
                </div>
                <div className="input-box">
                    <label>Email Address</label>
                    <input type="email" className="field" placeholder='Enter your Email Address' name='email' required />
                </div>
                <div className="input-box">
                    <label>Phone Number</label>
                    <input type="text" className="field" placeholder='Enter your Phone Number' name='Phone' required />
                </div>
                <div className="input-box">
                    <label>Your Message</label>
                    <textarea name="message" className="field mess" placeholder='Enter your Messsage' required></textarea>
                </div>
                <button type="submit">Send Message</button>
            </form>
        </section>

    )
}
export default Contact












