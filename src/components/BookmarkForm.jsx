import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import '../style/BookmarkForm.css';

const BookmarkForm = ({ addBookmark, editBookmark, updateBookmark, setEditBookmark }) => {
  const [title, setTitle] = useState('');
  const [extraTitle, setExtraTitle] = useState('');
  const [url, setUrl] = useState('');
  const [date, setDate] = useState(null);
  const [showExtra, setShowExtra] = useState(false);

  // 1. Change error state to an object
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editBookmark) {
      setTitle(editBookmark.title || '');
      setUrl(editBookmark.url || '');
      setDate(editBookmark.date ? new Date(editBookmark.date) : null);
      setShowExtra(false);
      setErrors({});
    } else {
      resetForm();
    }
  }, [editBookmark]);

  const resetForm = () => {
    setTitle('');
    setExtraTitle('');
    setUrl('');
    setDate(null);
    setShowExtra(false);
    setErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 2. Individual validation logic
    let validationErrors = {};
    if (!title) validationErrors.title = "Title is required";
    if (!extraTitle) validationErrors.extraTitle = "Additional Title is required";
    if (!url) validationErrors.url = "URL is required";
    if (!date) validationErrors.date = "Please select a date";

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const formattedDate = date.toISOString().split('T')[0];
    const finalTitle = showExtra && extraTitle ? `${title} - ${extraTitle}` : title;

    try {
      if (editBookmark) {
        await updateBookmark(editBookmark.id, { title: finalTitle, url, date: formattedDate });
      } else {
        await addBookmark({ title: finalTitle, url, date: formattedDate });
      }
      setEditBookmark(null);
      resetForm();
    } catch (error) {
      setErrors({ form: "Failed to save bookmark. Try again." });
    }
  };

  // Inline style for error text
  const errorStyle = {
    color: '#ff4d4d',
    fontSize: '12px',
    marginTop: '4px',
    textAlign: 'left',
    display: 'block'
  };

  return (
    <div className="form-wrapper">
      <div className="header-text">
        <h1>Your Personal Bookmark Organizer</h1>
        <p>Save and manage your favorite links</p>
      </div>

      <div className="BookmarkForm-box">
        <div className="form-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px', position: 'relative', width: '100%' }}>
            <h3 style={{ margin: 0, fontSize: '24px', textShadow: '2px 2px 2px #7e7cd1', textAlign: 'center' }}>
              {editBookmark ? "Update Your Bookmark" : "Add New Bookmark"}
            </h3>

            <button
              type="button"
              className="plus-add-btn"
              onClick={() => {
                setShowExtra(!showExtra);
                if (editBookmark) setEditBookmark(null);
              }}
              style={{ position: 'absolute', right: '-38px', bottom: '-58px', background: '#1e1e2d', color: 'white', border: 'none', borderRadius: '50%', width: '35px', height: '35px', cursor: 'pointer', fontWeight: 'bold', fontSize: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10 }}
            >
              {showExtra ? '-' : '+'}
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Global form error if API fails */}
            {errors.form && <div style={{ ...errorStyle, textAlign: 'center', marginBottom: '10px' }}>{errors.form}</div>}

            <div className="input-group">
              <input
                type="text"
                placeholder="Bookmark Title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors({ ...errors, title: "" }); // Clear specific error
                }}
                className="main-input"
                style={{ borderColor: errors.title ? 'red' : '' }}
              />
              {errors.title && <span style={errorStyle}>{errors.title}</span>}
            </div>

            {showExtra && (
              <div className="input-group" style={{ animation: 'fadeIn 0.3s' }}>
                <input
                  type="text"
                  placeholder="Additional Title Info"
                  value={extraTitle}
                  onChange={(e) => setExtraTitle(e.target.value)}
                  className="main-input"
                  style={{ border: '1px solid #1e1e2d' }}
                />
                {errors.extraTitle && <span style={errorStyle}>{errors.extraTitle}</span>}
              </div>
            )}

            <div className="input-group">
              <input
                type="url"
                placeholder="https://example.com"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  if (errors.url) setErrors({ ...errors, url: "" });
                }}
                className="main-input"
                style={{ borderColor: errors.url ? 'red' : '' }}
              />
              {errors.url && <span style={errorStyle}>{errors.url}</span>}
            </div>

            <div className="input-group">
              <DatePicker
                selected={date}
                onChange={(d) => {
                  setDate(d);
                  if (errors.date) setErrors({ ...errors, date: "" });
                }}
                className="main-input"
                placeholderText="Select a date"
                dateFormat="MMMM d, yyyy"
              />
              {errors.date && <span style={errorStyle}>{errors.date}</span>}
            </div>

            <div className="submit-btn">
              <button
                type="submit"
                style={{ background: '#19193a', color: 'white', width: '50%',cursor: 'pointer', padding: '12px' }}
              >
                {editBookmark ? "Update" : "Save"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BookmarkForm;