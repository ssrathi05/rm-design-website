import { useRef, useState } from 'react';
import { createTransactionsBatch } from '../services/transactionsService.js';
import { CSV_TEMPLATE, parseTransactionCsv } from '../utils/parseTransactionCsv.js';
import { formatCurrency, formatDate } from '../utils.js';

export default function CsvTransactionImport({ events, onImported }) {
  const fileRef = useRef(null);
  const [preview, setPreview] = useState([]);
  const [warnings, setWarnings] = useState([]);
  const [error, setError] = useState('');
  const [importing, setImporting] = useState(false);

  const downloadTemplate = () => {
    const blob = new Blob([CSV_TEMPLATE], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'rm-designs-transactions-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setPreview([]);
    setWarnings([]);
    try {
      const text = await file.text();
      const { rows, errors } = parseTransactionCsv(text);
      setPreview(rows);
      setWarnings(errors);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not parse CSV.');
    }
    e.target.value = '';
  };

  const handleImport = async () => {
    if (preview.length === 0) return;
    setImporting(true);
    setError('');
    try {
      await createTransactionsBatch(preview);
      setPreview([]);
      setWarnings([]);
      onImported?.();
    } catch (err) {
      setError(err.message || 'Import failed.');
    } finally {
      setImporting(false);
    }
  };

  const eventMap = Object.fromEntries(events.map((ev) => [ev.id, ev]));

  return (
    <section className="admin-panel">
      <h2>Import from CSV</h2>
      <p className="admin-muted admin-csv-help">
        Test bank-style expenses before debit card sync. Required columns:{' '}
        <strong>merchantName</strong>, <strong>amount</strong>, <strong>date</strong> (YYYY-MM-DD).
        Optional: category, note, linkedEventId (Firestore event id).
      </p>

      <div className="admin-csv-actions">
        <button type="button" className="admin-btn admin-btn--ghost" onClick={downloadTemplate}>
          Download sample CSV
        </button>
        <label className="admin-btn admin-btn--primary admin-btn--file">
          Choose CSV file
          <input
            ref={fileRef}
            type="file"
            accept=".csv,text/csv"
            onChange={handleFile}
            hidden
          />
        </label>
      </div>

      {error ? <p className="admin-alert admin-alert--error">{error}</p> : null}
      {warnings.length > 0 ? (
        <p className="admin-alert admin-alert--warn">
          Skipped rows: {warnings.join(' · ')}
        </p>
      ) : null}

      {preview.length > 0 ? (
        <>
          <p className="admin-muted">{preview.length} row(s) ready to import</p>
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Merchant</th>
                  <th>Category</th>
                  <th>Event</th>
                  <th>Amount</th>
                </tr>
              </thead>
              <tbody>
                {preview.map((row, i) => {
                  const linked = row.linkedEventId ? eventMap[row.linkedEventId] : null;
                  return (
                    <tr key={i}>
                      <td>{formatDate(row.date)}</td>
                      <td>{row.merchantName}</td>
                      <td>{row.category}</td>
                      <td>{linked ? linked.eventName : row.linkedEventId || '—'}</td>
                      <td>{formatCurrency(row.amount)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <button
            type="button"
            className="admin-btn admin-btn--primary"
            onClick={handleImport}
            disabled={importing}
          >
            {importing ? 'Importing…' : `Import ${preview.length} transaction(s)`}
          </button>
        </>
      ) : null}
    </section>
  );
}
