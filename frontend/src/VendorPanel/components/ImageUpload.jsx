import { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import PropTypes from "prop-types";

function ImageUpload({
  type,
  multiple,
  onFileUpload,
  onFileRemove,
  initialFiles = multiple ? [] : null,
}) {
  const [files, setFiles] = useState([]);

  // Initialize files from props when component mounts or initialFiles changes
  useEffect(() => {
    if (!initialFiles) {
      setFiles([]);
      return;
    }

    const filesToSet = Array.isArray(initialFiles)
      ? initialFiles
      : [initialFiles];
    const validFiles = filesToSet.filter(Boolean).map((file) => {
      if (file.preview && file.preview.startsWith("blob:")) {
        try {
          fetch(file.preview).catch(() => {
            if (file instanceof File) {
              file.preview = URL.createObjectURL(file);
            }
          });
        } catch (error) {
          if (file instanceof File) {
            file.preview = URL.createObjectURL(file);
          }
        }
      } else if (file instanceof File && !file.preview) {
        file = Object.assign(file, { preview: URL.createObjectURL(file) });
      }

      return file;
    });

    setFiles(validFiles);
  }, [initialFiles]);

  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "image/*": [],
    },
    multiple: multiple,
    onDrop: (acceptedFiles) => {
      const newFiles = acceptedFiles.map((file) =>
        Object.assign(file, { preview: URL.createObjectURL(file) })
      );

      let updatedFiles;
      if (!multiple) {
        updatedFiles = newFiles;

        files.forEach((file) => {
          if (file.preview && file.preview.startsWith("blob:")) {
            URL.revokeObjectURL(file.preview);
          }
        });
      } else {
        const uniqueFiles = newFiles.filter(
          (newFile) => !files.some((file) => file.name === newFile.name)
        );
        updatedFiles = [...files, ...uniqueFiles];
      }

      setFiles(updatedFiles);
      onFileUpload(multiple ? updatedFiles : newFiles[0] || null);
    },
  });

  const removeFile = (fileName) => {
    const removedFile = files.find((file) => file.name === fileName);
    if (removedFile) {
      if (removedFile.preview && removedFile.preview.startsWith("blob:")) {
        URL.revokeObjectURL(removedFile.preview);
      }

      onFileRemove(removedFile);
    }

    const updatedFiles = files.filter((file) => file.name !== fileName);
    setFiles(updatedFiles);

    if (!multiple) {
      onFileUpload(null);
    } else {
      onFileUpload(updatedFiles);
    }
  };

  useEffect(() => {
    return () => {
      files.forEach((file) => {
        if (file.preview && file.preview.startsWith("blob:")) {
          URL.revokeObjectURL(file.preview);
        }
      });
    };
  }, []);

  useEffect(() => {
    const currentUrls = new Set(
      files
        .filter((file) => file.preview && file.preview.startsWith("blob:"))
        .map((file) => file.preview)
    );

    return () => {
      Array.from(currentUrls).forEach((url) => {
        if (!files.some((file) => file.preview === url)) {
          URL.revokeObjectURL(url);
        }
      });
    };
  }, [files]);

  const thumbs = files.map((file) => (
    <div
      key={file.name}
      className="inline-flex flex-col items-center rounded border border-gray-300 p-4 m-2"
    >
      <a href={file.preview || "#"} target="_blank" rel="noopener noreferrer">
        <div className="h-16 w-32 flex items-center justify-center">
          {file.preview ? (
            <img
              src={file.preview}
              className="max-h-24 max-w-32 object-contain"
              alt={file.name}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Crect x='3' y='3' width='18' height='18' rx='2' ry='2'/%3E%3Ccircle cx='8.5' cy='8.5' r='1.5'/%3E%3Cpolyline points='21 15 16 10 5 21'/%3E%3C/svg%3E";
              }}
            />
          ) : (
            <div className="text-gray-400">No preview</div>
          )}
        </div>
      </a>
      <button
        onClick={() => removeFile(file.name)}
        className="mt-6 text-sm text-red-600 hover:text-red-800"
      >
        Remove
      </button>
    </div>
  ));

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
  onFileUpload: PropTypes.func.isRequired,
  onFileRemove: PropTypes.func.isRequired,
  initialFiles: PropTypes.oneOfType([PropTypes.array, PropTypes.object]),
};

export default ImageUpload;
