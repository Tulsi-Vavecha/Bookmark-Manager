import React from 'react';
import '../style/BookmarkList.css';
import { RiBookmark3Fill } from "react-icons/ri";
import { MdDelete, MdEdit, MdSearch } from "react-icons/md";

function BookmarkList({ bookmarks, deleteBookmark, setEditBookmark, searchTerm, 
  setSearchTerm, currentPage, setCurrentPage, totalPages }) {
  return (
    <div className="list-container">
      <div className="list-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <h3>Saved Bookmarks</h3>
          <RiBookmark3Fill style={{ color: 'white', fontSize: '30px' }} />
        </div>

        <div className="search-box" style={{ top:'10px', position: 'relative', width: '799px' }}>
          <MdSearch style={{ 
            position: 'absolute', 
            left: '10px', 
            top: '50%', 
            transform: 'translateY(-50%)', 
            color: '#1e1e2d',
            fontSize: '20px'
          }} />
          <input
            type="text"
            placeholder="Search bookmarks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '50%',
              padding: '8px 10px 8px 35px',
              borderRadius: '20px',
              border: 'none',
              outline: 'none',
              fontSize: '14px'
            }}
          />
        </div>
      </div>

      <div className="main-content">
        {(!bookmarks || bookmarks.length === 0) ? (
          <div className="content" style={{ textAlign: 'center', marginTop: '20px' }}>
            <p style={{ color: '#1e1e2d', fontSize: '24px' }}>
              {searchTerm ? "No results found!" : "No bookmarks saved yet!"}
            </p>
          </div>
        ) : (
          <>
            <div className="items-grid">
              {bookmarks.map((bookmark) => (
                <div className="bookmark-item" key={bookmark.id}>
                  <div className="info">
                    {/* UPDATED LINK STYLE BELOW */}
                    <a 
                      href={bookmark.url} 
                      target="_blank" 
                      rel="noreferrer" 
                      style={{ 
                        fontWeight: 'bold', 
                        textDecoration: 'underline', 
                        color: 'blue' 
                      }}
                    >
                      {bookmark.title}
                    </a>
                    <p style={{ fontSize: '12px', color: 'gray', margin: '5px 0 0 0' }}>{bookmark.date}</p>
                  </div>

                  <div className="actions">
                    <MdEdit
                      onClick={() => setEditBookmark(bookmark)}
                      style={{ cursor: 'pointer', fontSize: '22px', marginRight: '10px', color: '#0f5096d2' }}
                    />
                    <MdDelete
                      onClick={() => deleteBookmark(bookmark.id)}
                      style={{ color: '#e41e1e', fontSize: '22px', cursor: 'pointer' }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination UI remains the same */}
            {totalPages > 1 && (
              <div className="pagination-bar" style={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center', 
                marginTop: '25px', 
                gap: '10px' 
              }}>
                <button 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  style={{ padding: '5px 12px', cursor: 'pointer' }}
                >
                  Prev
                </button>

                {[...Array(totalPages)].map((_, index) => (
                  <button
                    key={index + 1}
                    onClick={() => setCurrentPage(index + 1)}
                    style={{
                      padding: '5px 12px',
                      backgroundColor: currentPage === index + 1 ? '#1e1e2d' : '#fff',
                      color: currentPage === index + 1 ? '#fff' : '#1e1e2d',
                      border: '1px solid #1e1e2d',
                      cursor: 'pointer',
                      borderRadius: '4px'
                    }}
                  >
                    {index + 1}
                  </button>
                ))}

                <button 
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  style={{ padding: '5px 12px', cursor: 'pointer' }}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default BookmarkList;