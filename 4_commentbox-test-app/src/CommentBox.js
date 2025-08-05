import React, { useState } from 'react';

export default function CommentBox({ onPost }) {
    const [text, setText] = useState('');

    const handlePost = () => {
        if (text.trim()) {
            onPost(text);
            setText('');
        }
    };

    return (
        <div>
            <input
                data-testid="comment-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a comment..."
            />
            <button data-testid="post-button" onClick={handlePost}>
                Post
            </button>
        </div>
    );
}
