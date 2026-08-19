import React, { useState, useEffect } from 'react';
import axios from 'axios';

const GetExample = () => {

    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {

        // Fetch posts when component mounts
        axios.get('https://jsonplaceholder.typicode.com/posts?_limit=5')

            .then(response => {

                setPosts(response.data);
                setLoading(false);

            })

            .catch(err => {

                setError(err.message);
                setLoading(false);

            });

    }, []);

    if (loading) {
        return <p>Loading posts...</p>;
    }

    if (error) {
        return <p style={{ color: 'red' }}>Error: {error}</p>;
    }

    return (

        <div
            style={{
                padding: '15px',
                border: '1px solid #ccc',
                borderRadius: '8px'
            }}
        >

            <h2>GET Request - Posts List</h2>

            <ul>

                {posts.map(post => (

                    <li key={post.id}>

                        <strong>{post.title}</strong>

                        <p>{post.body}</p>

                    </li>

                ))}

            </ul>

        </div>

    );
};

export default GetExample;