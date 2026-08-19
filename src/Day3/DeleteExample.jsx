import React, { useState } from 'react';
import axios from 'axios';

const DeleteExample = () => {

    const [postId, setPostId] = useState('1');
    const [message, setMessage] = useState('');

    const handleDelete = () => {

        axios
            .delete(
                `https://jsonplaceholder.typicode.com/posts/${postId}`
            )

            .then(res => {

                setMessage(
                    `Post ID ${postId} successfully deleted from server (Status: ${res.status}).`
                );

            })

            .catch(err => {

                setMessage(
                    `Delete operation failed: ${err.message}`
                );

            });
    };

    return (

        <div
            style={{
                padding: '15px',
                border: '1px solid #ccc',
                borderRadius: '8px',
                marginTop: '20px'
            }}
        >

            <h2>DELETE Request - Delete Post</h2>

            <div style={{ marginBottom: '10px' }}>

                <label>
                    Post ID to Delete:
                </label>

                <br />

                <input
                    type="number"
                    value={postId}
                    onChange={(e) => setPostId(e.target.value)}
                />

            </div>


            <button
                onClick={handleDelete}
                style={{
                    padding: '8px 16px',
                    backgroundColor: '#dc2626',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                Delete Post
            </button>


            {message && (
                <p
                    style={{
                        color: 'red',
                        marginTop: '10px',
                        fontWeight: 'bold'
                    }}
                >
                    {message}
                </p>
            )}

        </div>
    );
};

export default DeleteExample;