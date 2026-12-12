import React from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '../routes';

const LINK_TARGETS = {
  cookies: { label: 'Política de cookies', to: ROUTES.POLITIQUE_COOKIES },
  privacy: { label: 'Política de privacidad', to: ROUTES.POLITIQUE_CONFIDENTIALITE },
};

function renderCell(value) {
  if (typeof value === 'string' && /^https?:\/\//.test(value)) {
    return (
      <a href={value} target="_blank" rel="noopener noreferrer" className="text-primary underline break-all">
        {value}
      </a>
    );
  }
  return value;
}

function renderParagraph(block) {
  const target = block.link && LINK_TARGETS[block.link];
  if (!target || !block.text.includes(target.label)) return block.text;
  const [before, after] = block.text.split(target.label);
  return (
    <>
      {before}
      <Link to={target.to} className="text-primary underline">
        {target.label}
      </Link>
      {after}
    </>
  );
}

const LegalDocument = ({ blocks }) => (
  <div lang="es" className="text-[15px] text-text/75 leading-relaxed">
    {blocks.map((block, index) => {
      switch (block.type) {
        case 'h2':
          return (
            <h2 key={index} className="text-lg font-semibold text-primary mt-10 mb-3 first:mt-0">
              {block.text}
            </h2>
          );
        case 'h3':
          return (
            <h3 key={index} className="text-base font-semibold text-primary/90 mt-6 mb-2">
              {block.text}
            </h3>
          );
        case 'p':
          return (
            <p key={index} className="mb-3">
              {renderParagraph(block)}
            </p>
          );
        case 'ul':
          return (
            <ul key={index} className="space-y-1.5 mb-4">
              {block.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 w-1 h-1 rounded-full bg-primary/40 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        case 'table':
          return (
            <div key={index} className="overflow-x-auto mb-6">
              <table className="w-full text-sm border border-gray-200 border-collapse">
                {block.headers.some(Boolean) && (
                  <thead className="bg-primary/5">
                    <tr>
                      {block.headers.map((h, i) => (
                        <th key={i} className="text-left font-semibold text-primary px-3 py-2 border border-gray-200">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                )}
                <tbody>
                  {block.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) => (
                        <td key={c} className={`px-3 py-2 border border-gray-200 align-top ${c === 1 && block.headers[1] === 'Cookie' ? 'font-semibold' : ''}`}>
                          {renderCell(cell)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        case 'cookiePanel':
          return (
            <p key={index} className="mb-6 text-center">
              <button
                type="button"
                className="pdcc-open-modal px-5 py-2.5 rounded-xl font-medium text-white bg-primary hover:bg-primary/90 transition-colors"
              >
                {block.text}
              </button>
            </p>
          );
        default:
          return null;
      }
    })}
  </div>
);

export default LegalDocument;
