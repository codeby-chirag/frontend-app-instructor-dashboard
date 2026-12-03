import React, { useState } from 'react';
import { fetchStudentProgress, submitProgressOverride } from '../../api/progressOverride';
import ProgressSearch from './ProgressSearch';
import ProgressTable from './ProgressTable';

const getErrorMessage = (err: any, fallback: string): string => {
  const data = err?.response?.data;
  if (!data || typeof data === 'string') return fallback;
  if (data.error) return data.error;
  if (data.detail) return data.detail;
  const first = Object.values(data)[0];
  return Array.isArray(first) ? String(first[0]) : fallback;
};

const ProgressOverrideManager: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [busyBlockId, setBusyBlockId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const [searchContext, setSearchContext] = useState({ email: '', courseId: '' });
  const [progressData, setProgressData] = useState<any>(null);

  // Fetch + store progress. Does not touch the success/error messages.
  const loadProgress = async (email: string, courseId: string) => {
    const data = await fetchStudentProgress(email, courseId);
    setProgressData(data);
    setSearchContext({ email, courseId });
  };

  const handleSearch = async (email: string, courseId: string) => {
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    try {
      await loadProgress(email, courseId);
    } catch (err: any) {
      setError(getErrorMessage(err, 'Failed to fetch student progress.'));
      setProgressData(null);
    } finally {
      setLoading(false);
    }
  };

  const executeAction = async (blockId: string, payload: Record<string, unknown>) => {
    setBusyBlockId(blockId);
    setError(null);
    setSuccessMsg(null);
    try {
      const response = await submitProgressOverride({
        email: searchContext.email,
        course_id: searchContext.courseId,
        block_id: blockId,
        ...payload,
      });
      await loadProgress(searchContext.email, searchContext.courseId);
      setSuccessMsg(response.message);
    } catch (err: any) {
      setError(getErrorMessage(err, 'Action failed.'));
    } finally {
      setBusyBlockId(null);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Instructor Progress Override</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {successMsg && <div className="alert alert-success">{successMsg}</div>}

      <ProgressSearch onSearch={handleSearch} isLoading={loading} />

      <ProgressTable
        data={progressData}
        busyBlockId={busyBlockId}
        onOverrideGrade={(blockId, newGrade) =>
          executeAction(blockId, { action_type: 'override_grade', new_grade: newGrade })}
        onCompleteUnit={(blockId) =>
          executeAction(blockId, { action_type: 'complete_unit' })}
      />
    </div>
  );
};

export default ProgressOverrideManager;