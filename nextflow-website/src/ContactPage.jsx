import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function ContactPage() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Contact Us</h2>
      <div className="card p-4 mb-4">
        <p><strong>Email:</strong> contact@fusionware.com</p>
        <p><strong>Phone:</strong> +1-234-567-8901</p>
        <p><strong>Address:</strong> 123 Fusionware Ave, Tech City</p>
      </div>
      <footer className="mt-5 text-center">
        <hr />
        <p>contact@fusionware.com</p>
      </footer>
    </div>
  );
}

export default ContactPage;
