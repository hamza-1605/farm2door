import React from 'react';
// import { Link } from 'react-router-dom';

const ErrorPage = () => {
  return (
    <div className="notfound-container">
      <h1 className="display-1">404</h1>
      <p className="lead">Oops! The page you're looking for doesn't exist.</p>
      <a href="/" className="btn btn-primary mt-3">Go Back Home</a>
    </div>
  );
};

export default ErrorPage;