import React, { useState } from 'react';
import axios from 'axios';

const PutExample = () => {

    const [id, setId] = useState('1');

    const [title, setTitle] = useState(
        'Updated Post Title'
    );

    const [body, setBody] = useState(
        'Updated post body content.'
    );

    const [status, setStatus] = useState('');

    const handleUpdate = (e) => {

        e.preventDefault();

        const updatedData = {
            id: Number(id),
            title: title,
            body: body,
            userId: 1
        };

        axios
            .put(
                `https://jsonplaceholder.typicode.com/posts/${id}`,
                updatedData
            )

            .then(res => {

                setStatus(
                    `Post ID ${id} updated successfully! Response: ${JSON.stringify(res.data)}`
                );

            })

            .catch(err => {

                setStatus(
                    `Update failed: ${err.message}`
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

            <h2>PUT Request - Update Post</h2>

            <form onSubmit={handleUpdate}>

                <div style={{ marginBottom: '10px' }}>

                    <label>
                        Post ID to Update:
                    </label>

                    <br />

                    <input
                        type="number"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        required
                    />

                </div>


                <div style={{ marginBottom: '10px' }}>

                    <label>
                        Title:
                    </label>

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

                    <label>
                        Body:
                    </label>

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
                    Update Post
                </button>

            </form>


            {status && (
                <p
                    style={{
                        color: 'blue',
                        marginTop: '10px'
                    }}
                >
                    {status}
                </p>
            )}

        </div>
    );
};

export default PutExample;