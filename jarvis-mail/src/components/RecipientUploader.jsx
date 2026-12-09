import { useRef, useState } from "react";
import API from "../config/api";
import "./RecipientUploader.css";

function RecipientUploader({ onRecipientsLoaded }) {
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    setError("");
    setResult(null);
    setFile(null);

    if (!selectedFile) return;

    const allowedExtensions = [".csv", ".xlsx", ".xls"];

    const extension = selectedFile.name
      .substring(selectedFile.name.lastIndexOf("."))
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      setError("Please upload a CSV or Excel file.");
      return;
    }

    setFile(selectedFile);

    if (onRecipientsLoaded) {
      onRecipientsLoaded([]);
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      setError("");
      setResult(null);

      const response = await fetch(API.PREVIEW_RECIPIENTS, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "Unable to process the file."
        );
      }

      setResult(data);

      if (onRecipientsLoaded) {
        onRecipientsLoaded(data.recipients || []);
      }
    } catch (err) {
      setError(err.message || "Something went wrong.");

      if (onRecipientsLoaded) {
        onRecipientsLoaded([]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="recipient-uploader">
      <div className="uploader-heading">
        <div>
          <h3>Import Recipients</h3>
          <p>Upload a CSV or Excel contact list.</p>
        </div>

        <span className="upload-badge">JARVIS IMPORT</span>
      </div>

      <div className="upload-area">
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.xlsx,.xls"
          onChange={handleFileChange}
          hidden
        />

        <div className="upload-icon">↑</div>

        <h4>
          {file ? file.name : "Choose your recipient file"}
        </h4>

        <p>Supported formats: CSV, XLSX, XLS</p>

        <button
          type="button"
          className="choose-file-btn"
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
        >
          Browse Files
        </button>

        {file && (
          <button
            type="button"
            className="process-file-btn"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? "Processing..." : "Import Recipients"}
          </button>
        )}
      </div>

      {error && (
        <div className="upload-error">
          {error}
        </div>
      )}

      {result && (
        <div className="upload-results">
          <h4>Import Results</h4>

          <div className="upload-stats">
            <div>
              <strong>{result.totalRows ?? 0}</strong>
              <span>Total Rows</span>
            </div>

            <div>
              <strong>{result.validCount ?? 0}</strong>
              <span>Valid Emails</span>
            </div>

            <div>
              <strong>{result.invalidCount ?? 0}</strong>
              <span>Invalid Rows</span>
            </div>
          </div>

          <div className="recipient-preview">
            <h4>
              Valid Recipients ({result.recipients?.length ?? 0})
            </h4>

            {result.recipients?.length > 0 ? (
              result.recipients.map((recipient, index) => (
                <div
                  className="recipient-preview-row"
                  key={recipient.id || index}
                >
                  <div>
                    <strong>
                      {recipient.name || "Unknown"}
                    </strong>

                    <span>{recipient.email}</span>

                    <small>
                      Excel Row: {recipient.rowNumber}
                    </small>

                    {recipient.cc?.length > 0 && (
                      <small>
                        CC: {recipient.cc.join(", ")}
                      </small>
                    )}

                    {recipient.bcc?.length > 0 && (
                      <small>
                        BCC: {recipient.bcc.join(", ")}
                      </small>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p>No valid recipients found.</p>
            )}
          </div>

          {result.invalidRows?.length > 0 && (
            <div className="invalid-preview">
              <h4>Invalid Rows</h4>

              {result.invalidRows.slice(0, 10).map((row, index) => (
                <div key={index}>
                  <strong>Row {row.row}</strong>

                  {row.errors?.map((message, errorIndex) => (
                    <p key={errorIndex}>{message}</p>
                  ))}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default RecipientUploader;