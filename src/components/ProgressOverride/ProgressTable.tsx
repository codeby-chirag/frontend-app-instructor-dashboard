import React, { useState } from 'react';

interface Section {
  block_id: string;
  display_name: string;
  earned: number;
  possible: number;
  is_complete: boolean;
}

interface ProgressTableProps {
  data: { percent: number; passed: boolean; sections: Section[] } | null;
  busyBlockId?: string | null;
  onOverrideGrade: (blockId: string, newGrade: number) => void;
  onCompleteUnit: (blockId: string) => void;
}

const ProgressTable: React.FC<ProgressTableProps> = ({
  data, busyBlockId = null, onOverrideGrade, onCompleteUnit,
}) => {
  const [grades, setGrades] = useState<Record<string, string>>({});

  if (!data) return null;

  const isValid = (v?: string) => {
    const n = parseFloat(v ?? '');
    return !Number.isNaN(n) && n >= 0 && n <= 100;
  };

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h5 className="card-title m-0">Current Progress</h5>
          <div className="badge bg-secondary fs-6 p-2">
            Overall Grade: {Math.round(data.percent * 100)}% · {data.passed ? 'Passed' : 'Not passed'}
          </div>
        </div>

        <table className="table table-hover border">
          <thead className="table-light">
            <tr>
              <th>Unit</th>
              <th>Score</th>
              <th>Completion</th>
              <th>Set grade (% of points)</th>
            </tr>
          </thead>
          <tbody>
            {data.sections.map((unit) => {
              const busy = busyBlockId === unit.block_id;
              return (
                <tr key={unit.block_id}>
                  <td className="align-middle">
                    {unit.display_name}
                    <div className="text-muted small">{unit.block_id}</div>
                  </td>
                  <td className="align-middle">{unit.earned}/{unit.possible}</td>
                  <td className="align-middle">
                    {unit.is_complete ? (
                      <span className="text-success font-weight-bold">Completed</span>
                    ) : (
                      <>
                        <span className="text-danger font-weight-bold mr-2">Incomplete</span>
                        <button
                          className="btn btn-sm btn-outline-primary"
                          disabled={busy}
                          onClick={() => onCompleteUnit(unit.block_id)}
                        >
                          Mark complete
                        </button>
                      </>
                    )}
                  </td>
                  <td className="align-middle">
                    <div className="d-flex gap-2">
                      <input
                        type="number"
                        className="form-control form-control-sm w-25"
                        min="0"
                        max="100"
                        step="1"
                        placeholder="0-100"
                        value={grades[unit.block_id] ?? ''}
                        onChange={(e) => setGrades({ ...grades, [unit.block_id]: e.target.value })}
                      />
                      <button
                        className="btn btn-sm btn-warning"
                        disabled={busy || !isValid(grades[unit.block_id])}
                        onClick={() => onOverrideGrade(unit.block_id, parseFloat(grades[unit.block_id]) / 100)}
                      >
                        Set grade
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProgressTable;