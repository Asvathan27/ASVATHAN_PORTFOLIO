import { useEffect } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { triggerFileDownload, useAssetAvailability } from '../utils/assetUtils';

export default function DocumentModal({ doc, onClose }) {
  const { available, checking, url } = useAssetAvailability(doc?.path || '');

  useEffect(() => {
    if (!doc) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [doc, onClose]);

  if (!doc) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="doc-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <h3 id="doc-modal-title" className="modal-title">
              {doc.title}
            </h3>
            {doc.subtitle && (
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 2 }}>
                {doc.subtitle}
              </div>
            )}
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close document preview"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {checking ? (
            <div className="resume-empty-state" style={{ margin: '0 auto' }}>
              <p className="resume-empty-text">Checking document availability...</p>
            </div>
          ) : available ? (
            <iframe
              src={url}
              title={doc.title}
              className="modal-pdf-frame"
            />
          ) : (
            <div className="resume-empty-state" style={{ margin: '0 auto' }}>
              <div className="resume-empty-icon">
                <FileText size={26} />
              </div>
              <h4 className="resume-empty-title">
                {doc.emptyMessage || 'Certificate will be added soon.'}
              </h4>
              <p className="resume-empty-text">
                This document placeholder is ready. Upload the original PDF file to display and
                download it directly here.
              </p>
              <div className="mono-tag" style={{ justifyContent: 'center' }}>
                public/{doc.path}
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {available && (
            <>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <ExternalLink size={15} />
                Open in New Tab
              </a>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => triggerFileDownload(doc.path, doc.fileName)}
              >
                <Download size={15} />
                Download PDF
              </button>
            </>
          )}
          <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
