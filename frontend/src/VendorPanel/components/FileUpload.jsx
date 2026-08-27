import { useState } from "react";
import { useDropzone } from "react-dropzone";
import PropTypes from "prop-types";

function FileUpload({ type, multiple }) {
  const [files, setFiles] = useState([]);

  const { getRootProps, getInputProps } = useDropzone({
    accept:
      type === "image"
        ? { "image/*": [] }
        : {
            "image/*": [],
            "application/pdf": [],
            "application/msword": [],
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
              [],
          },
    multiple: multiple,
    onDrop: (acceptedFiles) => {
      const newFiles = acceptedFiles.map((file) =>
        Object.assign(file, { preview: URL.createObjectURL(file) })
      );

      setFiles((prevFiles) => {
        if (!multiple) return newFiles; // Replace existing file in single mode

        // Prevent duplicates by checking existing file names
        const uniqueFiles = newFiles.filter(
          (newFile) => !prevFiles.some((file) => file.name === newFile.name)
        );

        return [...prevFiles, ...uniqueFiles];
      });
    },
  });

  const removeFile = (fileName) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file.name !== fileName));
  };

  const thumbs = files.map((file) => {
    const isImage = file.type.startsWith("image/");
    const isPdf = file.type === "application/pdf";
    const isDoc =
      file.type === "application/msword" ||
      file.type ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

    return (
      <div
        key={file.name}
        className="inline-flex flex-col items-center rounded border border-gray-300 p-2 m-2"
      >
        <div className="flex min-w-0 overflow-hidden">
          {isImage ? (
            <img
              src={file.preview}
              className="block w-auto h-24"
              alt={file.name}
            />
          ) : isPdf ? (
            <embed
              src={file.preview}
              className="block w-auto h-24"
              type="application/pdf"
            />
          ) : isDoc ? (
            <div className="w-auto h-24 flex items-center justify-center">
              <span className="text-gray-600">{file.name}</span>
            </div>
          ) : (
            <div className="w-auto h-24 flex items-center justify-center">
              <span className="text-gray-600">Unsupported file type</span>
            </div>
          )}
        </div>
        <button
          onClick={() => removeFile(file.name)}
          className="mt-2 text-sm text-red-600 hover:text-red-800"
        >
          Remove
        </button>
      </div>
    );
  });

  return (
    <section className="container">
      <div
        {...getRootProps({
          className:
            "dropzone border-dashed border-2 border-gray-400 p-6 rounded-md cursor-pointer",
        })}
      >
        <input {...getInputProps()} />
        <p className="text-center text-gray-600">
          Drag &apos;n&apos; drop some files here, or click to select files
        </p>
      </div>
      <aside className="flex flex-wrap mt-4">{thumbs}</aside>
    </section>
  );
}

ImageUpload.propTypes = {
  type: PropTypes.string,
  multiple: PropTypes.bool,
};

export default FileUpload;
