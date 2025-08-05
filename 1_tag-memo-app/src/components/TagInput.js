import React, { useState } from 'react';

const TagInput = React.memo(({ onAddTag }) => {
    const [input, setInput] = useState('');

    console.log('Rendering TagInput');

    return (
        <div>
            <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter a tag"
            />
            <button
                onClick={() => {
                    if (input.trim()) {
                        onAddTag(input.trim());
                        setInput('');
                    }
                }}
            >
                Add Tag
            </button>
        </div>
    );
});

export default TagInput;
