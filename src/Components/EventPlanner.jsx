import React from 'react';
import './EventPlanner.css'; // Import CSS file for styling

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
  {/* Page Header */}
  <header>
    <h1>Welcome to Jebulan Event Planner</h1>
  </header>
  
  <section className="description">
    {/* Brief Description*/}
    <p>
        Plan your event and organize at Jebulan Event Planner
    </p>
    {/* Primary call-to-action button*/}
    <button className="get-started-button">Get Started</button>
  </section>

  <section className="events_categories">
      {/* Social event types */}
  <div>
    <h2>Social Events:</h2>
    <ul>
      <li>Birthday parties</li>
      <li>Anniversary celebrations</li>
      <li>Wedding receptions</li>
      <li>Bridal and baby showers</li>
      <li>Graduation parties</li>
      <li>Family reunions</li>
    </ul>
  </div>

  {/* Entertainment-based event types */}
  <div>
    <h2>Entertainment Events:</h2>
    <ul>
      <li>Concerts</li>
      <li>Music festivals</li>
      <li>Film screenings</li>
      <li>Comedy shows</li>
      <li>Art exhibitions</li>
      <li>Cultural events</li>
      <li>Party Booth</li>
    </ul>
  </div>

  {/* Community-focused event types */}
  <div>
    <h2>Community Events:</h2>
    <ul>
      <li>Fundraising events</li>
      <li>Charity Events</li>
      <li>Volunteer drives</li>
      <li>Community festivals</li>
    </ul>
  </div>
  </section>

  <section className="features">
    {/* Section heading */}
  <h2>Features</h2>
  {/* List of key platform features */}
  <ul>
    <li>Easy event creation and management</li>
    <li>Customizable event templates</li>
    <li>Guest list management</li>
    <li>Real-time collaboration</li>
    <li>Reminders and notifications</li>
  </ul>
  </section>

  <section className="testimonials">
     {/* Section heading */}
  <h2>Testimonials</h2>

  <div className="testimonial">
    <p>Jebulan Event Planner made organizing my Charity events a breeze. Highly recommended!</p>
    <p className="author">- Rose Tapado</p>
  </div>
  {/* Another testimonial block */}
  <div className="testimonial">
    <p>Thank you so much for making the wedding day special and it was the perfect arrangement really appreciate your team displayed.</p>
    <p className="author">- William Smith</p>
  </div>
  </section>

  {/* Section to provide contact information or a contact form */}
  <section className="contact">
  {/* Section heading */}
  <h2>Contact</h2>
  {/* Contact form */}
  <form>
    {/* Name input field */}
    <input type="text" placeholder="Name" />
    {/* Email Input field */}
    <input type="email" placeholder="Email" />
    {/* Message johnpaul*/}
    <textarea placeholder="Message"></textarea>
    {/* Submit button */}
    <button className="submit-button">Send</button>
  </form>
</section>
        </div>
    );
};

export default EventPlanner;
