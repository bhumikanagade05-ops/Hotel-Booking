import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Hotels from "./pages/Hotels";
import HotelDetails from "./pages/HotelDetails";
import Booking from "./pages/Booking";
import BookingConfirmation from "./pages/BookingConfirmation";
import MyBookings from "./pages/MyBookings";
import Favorites from "./pages/Favorites";
import Deals from "./pages/Deals";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import Flights from "./pages/Flights";
import Auth from "./pages/Auth";
import Payment from "./pages/Payment";
import ProtectedRoute from "./components/ProtectedRoute";
import BackButton from "./components/BackButton";
function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <div className="container page-back"><BackButton /></div>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hotels" element={<Hotels />} />
            <Route path="/hotel/:id" element={<HotelDetails />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/booking" element={<ProtectedRoute><Booking /></ProtectedRoute>} />
            <Route path="/payment" element={<ProtectedRoute><Payment /></ProtectedRoute>} />
            <Route path="/booking-confirmation/:id" element={<ProtectedRoute><BookingConfirmation /></ProtectedRoute>} />
            <Route path="/my-bookings" element={<ProtectedRoute><MyBookings /></ProtectedRoute>} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/deals" element={<Deals />} />
            <Route path="/about" element={<About />} />

            <Route path="/stays" element={<Hotels />} />
            <Route path="/flights" element={<Flights />} />
            <Route path="*" element={<NotFound />} />

          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
/*
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// function App() {

//     // Store posts
//     const [posts, setPosts] = useState([]);

//     // Store title entered by user
//     const [title, setTitle] = useState('');

//     // Store ID of post currently being edited
//     const [editingId, setEditingId] = useState(null);


//     // ==========================================
//     // 1. GET - Fetch initial list
//     // ==========================================

//     useEffect(() => {

//         axios
//             .get(`${API_URL}?_limit=5`)
//             .then(res => {
//                 setPosts(res.data);
//             })
//             .catch(err => {
//                 console.log('Error fetching posts:', err);
//             });

//     }, []);


//     // ==========================================
//     // 2. POST & PUT - Submit Handler
//     // ==========================================

//     const handleSubmit = (e) => {

//         e.preventDefault();

//         // Do not submit empty title
//         if (!title.trim()) {
//             return;
//         }


//         // ======================================
//         // PUT - Update existing post
//         // ======================================

//         if (editingId) {

//             axios
//                 .put(
//                     `${API_URL}/${editingId}`,
//                     {
//                         title: title,
//                         body: 'Updated Body',
//                         userId: 1
//                     }
//                 )

//                 .then(res => {

//                     setPosts(
//                         posts.map(post =>
//                             post.id === editingId
//                                 ? res.data
//                                 : post
//                         )
//                     );

//                     setEditingId(null);

//                     setTitle('');

//                 })

//                 .catch(err => {
//                     console.log('Error updating post:', err);
//                 });

//         }


//         // ======================================
//         // POST - Create new post
//         // ======================================

//         else {

//             axios
//                 .post(
//                     API_URL,
//                     {
//                         title: title,
//                         body: 'New Body',
//                         userId: 1
//                     }
//                 )

//                 .then(res => {

//                     setPosts([
//                         res.data,
//                         ...posts
//                     ]);

//                     setTitle('');

//                 })

//                 .catch(err => {
//                     console.log('Error creating post:', err);
//                 });

//         }
//     };


//     // ==========================================
//     // 3. EDIT - Set Edit Mode
//     // ==========================================

//     const handleEdit = (post) => {

//         setEditingId(post.id);

//         setTitle(post.title);

//     };


//     // ==========================================
//     // 4. DELETE - Delete Post
//     // ==========================================

//     const handleDelete = (id) => {

//         axios
//             .delete(`${API_URL}/${id}`)

//             .then(() => {

//                 setPosts(
//                     posts.filter(post => post.id !== id)
//                 );

//             })

//             .catch(err => {
//                 console.log('Error deleting post:', err);
//             });

//     };


//     // ==========================================
//     // USER INTERFACE
//     // ==========================================

//     return (

//         <div
//             style={{
//                 maxWidth: '600px',
//                 margin: '20px auto',
//                 fontFamily: 'sans-serif'
//             }}
//         >

//             <h1 style={{ textAlign: 'center' }}>
//                 React Vite API Management
//             </h1>


//             {/* ================================
//                 FORM
//             ================================= * /}

//             <form
//                 onSubmit={handleSubmit}
//                 style={{
//                     display: 'flex',
//                     gap: '10px',
//                     marginBottom: '20px'
//                 }}
//             >

//                 <input
//                     type="text"
//                     placeholder="Enter post title"
//                     value={title}
//                     onChange={(e) => setTitle(e.target.value)}
//                     style={{
//                         flex: 1,
//                         padding: '8px'
//                     }}
//                 />


//                 <button
//                     type="submit"
//                     style={{
//                         padding: '8px 16px'
//                     }}
//                 >

//                     {editingId ? 'Update' : 'Add'}

//                 </button>

//             </form>


//             {/* ================================
//                 POSTS LIST
//             ================================= * /}

//             <ul
//                 style={{
//                     listStyle: 'none',
//                     padding: 0
//                 }}
//             >

//                 {posts.map(post => (

//                     <li
//                         key={post.id}
//                         style={{
//                             display: 'flex',
//                             justifyContent: 'space-between',
//                             padding: '10px',
//                             borderBottom: '1px solid #ddd'
//                         }}
//                     >

//                         <span>
//                             {post.title}
//                         </span>


//                         <div>

//                             {/* EDIT BUTTON * /}

//                             <button
//                                 onClick={() => handleEdit(post)}
//                                 style={{
//                                     marginRight: '5px'
//                                 }}
//                             >
//                                 Edit
//                             </button>


//                             {/* DELETE BUTTON * /}

//                             <button
//                                 onClick={() => handleDelete(post.id)}
//                                 style={{
//                                     backgroundColor: 'red',
//                                     color: 'white',
//                                     border: 'none',
//                                     padding: '4px 8px'
//                                 }}
//                             >
//                                 Delete
//                             </button>

//                         </div>

//                     </li>

//                 ))}

//             </ul>

//         </div>
//     );
// }

// export default App;




import Main from "./Day3/Main";

function App() {
  return <Main />;
}

export default App;
*/
