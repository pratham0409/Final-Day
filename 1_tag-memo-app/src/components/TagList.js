import React from 'react';

const TagList = React.memo(({ tags, filter }) => {
    const filteredTags = React.useMemo(() => {
        return tags.filter((tag) => tag.includes(filter));
    }, [tags, filter]);

    console.log('Rendering TagList');

    return (
        <ul>
            {filteredTags.map((tag, index) => (
                <li key={index}>{tag}</li>
            ))}
        </ul>
    );
});

export default TagList;
