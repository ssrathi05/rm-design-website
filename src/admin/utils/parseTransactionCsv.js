import { TRANSACTION_CATEGORIES } from '../constants.js';

const HEADER_ALIASES = {
  merchantName: ['merchantname', 'merchant', 'vendor', 'description', 'name', 'payee'],
  amount: ['amount', 'debit', 'credit', 'price', 'total'],
  date: ['date', 'transactiondate', 'posted', 'postingdate'],
  category: ['category', 'type'],
  note: ['note', 'notes', 'memo', 'description'],
  linkedEventId: ['linkedeventid', 'eventid', 'event'],
};

function normalizeHeader(h) {
  return h.trim().toLowerCase().replace(/[^a-z0-9]/g, '');
}

function mapHeaders(headerRow) {
  const map = {};
  headerRow.forEach((raw, index) => {
    const key = normalizeHeader(raw);
    for (const [field, aliases] of Object.entries(HEADER_ALIASES)) {
      if (aliases.includes(key)) {
        map[field] = index;
      }
    }
  });
  return map;
}

function parseCsvLine(line) {
  const cells = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function parseDate(value) {
  const v = value.trim();
  if (!v) return '';
  if (/^\d{4}-\d{2}-\d{2}$/.test(v)) return v;
  const d = new Date(v);
  if (Number.isNaN(d.getTime())) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseAmount(value) {
  const cleaned = String(value).replace(/[$,\s]/g, '');
  const num = Number.parseFloat(cleaned);
  return Number.isFinite(num) ? Math.abs(num) : NaN;
}

export function parseTransactionCsv(text) {
  const lines = text
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    throw new Error('CSV must include a header row and at least one data row.');
  }

  const headerRow = parseCsvLine(lines[0]);
  const columnMap = mapHeaders(headerRow);

  if (columnMap.merchantName === undefined || columnMap.amount === undefined) {
    throw new Error(
      'CSV must include merchant and amount columns. Use the sample template headers.',
    );
  }
  if (columnMap.date === undefined) {
    throw new Error('CSV must include a date column.');
  }

  const rows = [];
  const errors = [];

  for (let i = 1; i < lines.length; i += 1) {
    const cells = parseCsvLine(lines[i]);
    const get = (field) => {
      const idx = columnMap[field];
      return idx === undefined ? '' : (cells[idx] ?? '');
    };

    const merchantName = get('merchantName');
    const amount = parseAmount(get('amount'));
    const date = parseDate(get('date'));
    let category = get('category') || 'Other';
    if (!TRANSACTION_CATEGORIES.includes(category)) {
      category = 'Other';
    }
    const note = get('note');
    const linkedEventId = get('linkedEventId') || '';

    if (!merchantName) {
      errors.push(`Row ${i + 1}: missing merchant name`);
      continue;
    }
    if (Number.isNaN(amount)) {
      errors.push(`Row ${i + 1}: invalid amount`);
      continue;
    }
    if (!date) {
      errors.push(`Row ${i + 1}: invalid date`);
      continue;
    }

    rows.push({
      merchantName,
      amount,
      date,
      category,
      note,
      linkedEventId,
    });
  }

  if (rows.length === 0 && errors.length > 0) {
    throw new Error(errors.join('; '));
  }

  return { rows, errors };
}

export const CSV_TEMPLATE = `merchantName,amount,date,category,note,linkedEventId
Party City,45.99,2026-05-01,Balloons & supplies,Garland supplies,
Amazon,32.50,2026-05-03,Other,Backdrop clips,
`;
