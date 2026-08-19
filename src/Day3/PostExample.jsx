import React, { useState } from 'react';
import axios from 'axios';

const PostExample = () => {

    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const [responseMsg, setResponseMsg] = useState(null);

    const handleSubmit = (e) => {

        e.preventDefault();

        const newPost = {
            title: title,
            body: body,
            userId: 1
        };

        axios
            .post('https://jsonplaceholder.typicode.com/posts', newPost)

            .then(res => {

                setResponseMsg(
                    `Post created successfully! New ID: ${res.data.id}`
                );

                setTitle('');
                setBody('');

            })

            .catch(err => {

                setResponseMsg(
                    `Error creating post: ${err.message}`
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

            <h2>POST Request - Add New Post</h2>

            <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: '10px' }}>

                    <label>Title:</label>
                    <br />

                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '8px'
                        }}
                    />

                </div>


                <div style={{ marginBottom: '10px' }}>

                    <label>Body:</label>
                    <br />

                    <textarea
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        required
                        style={{
                            width: '100%',
                            padding: '8px'
                        }}
                    />

                </div>


                <button
                    type="submit"
                    style={{
                        padding: '8px 16px',
                        cursor: 'pointer'
                    }}
                >
                    Submit Post
                </button>

            </form>


            {responseMsg && (
                <p
                    style={{
                        color: 'green',
                        fontWeight: 'bold'
                    }}
                >
                    {responseMsg}
                </p>
            )}

        </div>
    );
};

export default PostExample;