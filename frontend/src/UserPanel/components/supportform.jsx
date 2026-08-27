import ImageUpload from "../../VendorPanel/components/ImageUpload";

function SupportForm() {
  return (
    <div className="w-full max-w-2xl mx-auto py-2 flex flex-col gap-6 ">
      {/* Email Input */}
      <div className="form-group">
        <input
          type="email"
          id="email"
          placeholder="Email"
          className="form-control w-full border border-gray-300 p-3 rounded-md"
        />
      </div>

      {/* Phone Input */}
      <div className="form-group">
        <input
          type="number"
          id="phone"
          placeholder="Phone Number"
          className="form-control w-full border border-gray-300 p-3 rounded-md"
        />
      </div>

      {/* Query Type Select */}
      <div className="form-group">
        <select
          id="queryType"
          className="form-select w-full border border-gray-300 p-3 rounded-md"
        >
          <option value="" disabled hidden>Select Query Type</option>
          <option value="info">Info</option>
          <option value="grievance">Grievance</option>
          <option value="support">Support</option>
          <option value="review">Review</option>
        </select>
      </div>

      {/* Subject Input */}
      <div className="form-group">
        <input
          type="text"
          id="subject"
          placeholder="Subject"
          className="form-control w-full border border-gray-300 p-3 rounded-md"
        />
      </div>

      {/* Description Textarea */}
      <div className="w-full flex flex-col gap-4 form-group">
        <textarea
          name="description"
          id="description"
          placeholder="Description"
          className="form-control w-full border border-gray-300 p-3 rounded-md"
          rows={5}
        ></textarea>
      </div>

      {/* File Upload */}
      <div className="flex flex-col gap-4">
        <p className="text-gray-600 font-medium">Attachments (if any)</p>
        <ImageUpload type="all" multiple={true} />
      </div>

      {/* Submit Button */}
      <div className="flex justify-center">
        <button className="bg-[#FE7A00] text-white font-medium px-6 py-3 rounded-md w-full sm:w-auto">
          Submit
        </button>
      </div>
    </div>
  );
}

export default SupportForm;
