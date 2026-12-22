import React from 'react';
import './BlogTable.css';
import { IconCheck } from '@/components/Icons';

export default function BlogTable({ tableData }) {
  if (!tableData || !tableData.headers?.length || !tableData.rows?.length) return null;

  return (
    <div className="blog-table-container">
      {tableData.caption && (
        <div className="blog-table-header">
          <span className="blog-table-tag">Clinical Comparison Table</span>
          <h4 className="blog-table-caption">{tableData.caption}</h4>
        </div>
      )}

      <div className="blog-table-scroll">
        <table className="blog-table">
          <thead>
            <tr>
              {tableData.headers.map((head, idx) => (
                <th key={idx} className={idx === 0 ? 'col-aspect' : ''}>
                  {head}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.rows.map((row, rIdx) => (
              <tr key={rIdx}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className={cIdx === 0 ? 'col-aspect-cell' : ''}>
                    {cIdx > 0 && typeof cell === 'string' && cell.startsWith('Yes') && (
                      <span className="badge-yes">
                        <IconCheck />
                      </span>
                    )}
                    <span>{cell}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="blog-table-footer">
        <small>Source: IMAC AT HOME Clinical Governance &amp; Healthcare Operations Standards (Mumbai Metropolitan Region).</small>
      </div>
    </div>
  );
}
