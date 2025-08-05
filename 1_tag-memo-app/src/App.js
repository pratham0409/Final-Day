import React, { useState, useCallback } from 'react';
import TagInput from './components/TagInput';
import TagList from './components/TagList';

function App() {
  const [tags, setTags] = useState(['react', 'memo', 'javascript']);
  const [filter, setFilter] = useState('');
  const [counter, setCounter] = useState(0);

  const handleAddTag = useCallback(
    (newTag) => setTags((prev) => [...prev, newTag]),
    []
  );

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Tag Memo App</h1>

      <div className="mb-3">
        <label className="form-label">Filter Tags:</label>
        <input
          className="form-control"
          placeholder="e.g. re"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <TagInput onAddTag={handleAddTag} />

      <div className="mt-4">
        <h5>Filtered Tags:</h5>
        <TagList tags={tags} filter={filter} />
      </div>

      <hr />

      <div className="text-center">
        <button
          className="btn btn-warning mt-3"
          onClick={() => setCounter((c) => c + 1)}
        >
          Unrelated State: {counter}
        </button>
      </div>
    </div>
  )
}


export default App;
