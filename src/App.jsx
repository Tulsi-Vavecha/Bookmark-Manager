import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import BookmarkForm from './components/BookmarkForm';
import BookmarkList from './components/BookmarkList';

function Bookmark() {
  const [bookmarks, setBookmarks] = useState([]);
  const [editBookmark, setEditBookmark] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const API_URL = "https://69cb8d0b0b417a19e07ad6ca.mockapi.io/bookmarklist";

  const fetchBookmarks = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setBookmarks(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching:", error);
    }
  };

  useEffect(() => { 
    fetchBookmarks();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  const addBookmark = async (bookmark) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(bookmark),
    });
    const newB = await res.json();
    setBookmarks((prev) => [...prev, newB]);
    setEditBookmark(null); 
  };

  const deleteBookmark = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });

    // RESET LOGIC: If we delete the item we are currently editing, clear the form
    if (editBookmark && String(editBookmark.id) === String(id)) {
      setEditBookmark(null);
    }

    setBookmarks((prev) => prev.filter((item) => item.id !== id));
  };

  const updateBookmark = async (id, updatedData) => {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedData),
    });
    const updated = await res.json();
    setBookmarks((prev) => prev.map((b) => (String(b.id) === String(id) ? updated : b)));
    setEditBookmark(null);
  };

  const filteredBookmarks = bookmarks.filter((b) =>
    b.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredBookmarks.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredBookmarks.length / itemsPerPage);

  return (
    <div>
      <Navbar />
      <BookmarkForm
        addBookmark={addBookmark}
        editBookmark={editBookmark}
        updateBookmark={updateBookmark}
        setEditBookmark={setEditBookmark}
      />
      <BookmarkList
        bookmarks={currentItems}
        deleteBookmark={deleteBookmark}
        setEditBookmark={setEditBookmark}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPages={totalPages}
      />
    </div>
  );
}

export default Bookmark;