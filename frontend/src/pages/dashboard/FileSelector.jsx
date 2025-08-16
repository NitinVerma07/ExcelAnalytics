import React, { useState, useEffect } from 'react';

const FileSelector = () => {
  const [files, setFiles] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    // TODO: Replace with API call to fetch user files
    setFiles([
      { id: 1, name: 'Excel Report 1.xlsx' },
      { id: 2, name: 'Sales Data.xlsx' },
    ]);
  }, []);

  return (
    <div>
      <h3 className="text-xl font-semibold mb-3">Select a file</h3>
      <ul>
        {files.map((file) => (
          <li
            key={file.id}
            className={`p-2 cursor-pointer rounded ${
              selectedFile?.id === file.id ? 'bg-blue-500 text-white' : 'bg-gray-100'
            } mb-2`}
            onClick={() => setSelectedFile(file)}
          >
            {file.name}
          </li>
        ))}
      </ul>
      {selectedFile && (
        <div className="mt-4">
          <strong>Selected File:</strong> {selectedFile.name}
        </div>
      )}
    </div>
  );
};

export default FileSelector;
