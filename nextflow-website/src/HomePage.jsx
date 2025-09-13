import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function HomePage() {
  return (
    <div className="container text-center mt-5">
      <h1 className="display-4 mb-4">Rainbow Phone Product Launch</h1>
      <p className="lead mb-5">Experience the vibrant colors and cutting-edge technology of the new Rainbow Phone!</p>
      <img src="https://via.placeholder.com/400x300?text=Rainbow+Phone" alt="Rainbow Phone" className="img-fluid mb-4" />
      <footer className="mt-5">
        <hr />
        <p>contact@fusionware.com</p>
      </footer>
    </div>
  );
}

export default HomePage;
