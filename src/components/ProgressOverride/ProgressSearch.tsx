import React, { useState } from 'react';

interface ProgressSearchProps {
  onSearch: (email: string, courseId: string) => void;
  isLoading: boolean;
}

const ProgressSearch: React.FC<ProgressSearchProps> = ({ onSearch, isLoading }) => {
  const [email, setEmail] = useState('');
  const [courseId, setCourseId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && courseId) {
      onSearch(email, courseId);
    }
  };

  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">Lookup Student Progress</h5>
        <form onSubmit={handleSubmit} className="d-flex gap-3 align-items-end">
          <div className="flex-grow-1">
            <label className="form-label font-weight-bold">Student Email</label>
            <input 
              type="email" 
              className="form-control" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="student@example.com" 
              required 
            />
          </div>
          <div className="flex-grow-1">
            <label className="form-label font-weight-bold">Course ID</label>
            <input 
              type="text" 
              className="form-control" 
              value={courseId} 
              onChange={(e) => setCourseId(e.target.value)} 
              placeholder="course-v1:Org+Course+Run" 
              required 
            />
          </div>
          <button type="submit" className="btn btn-primary px-4" disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProgressSearch;