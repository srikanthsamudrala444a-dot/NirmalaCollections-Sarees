import React from 'react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../components/UI';

/**
 * Not Found (404) Page Component
 */
export const NotFoundPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <EmptyState
        title="404 - Page Not Found"
        message="Oops! The page you're looking for doesn't exist or has been moved."
        action={
          <Link to="/" className="btn-primary">
            Go Back Home
          </Link>
        }
      />
    </div>
  );
};
