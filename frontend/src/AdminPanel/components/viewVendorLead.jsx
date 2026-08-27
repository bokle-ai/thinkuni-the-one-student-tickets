import { useParams, Link } from "react-router-dom";

const ViewVendorLeadsTable = () => {
  const { id } = useParams();

  const vendorData = {
    name: "Vendor Lead Name",
    companyName: "Vendor Lead Company",
    companyAddress: "123 Silicon Valley, CA",
    category: ["IT", "SaaS", "Cloud"],
    email: "vendorlead@gmail.com",
    phone: "+91 1234567890",
    websiteUrl: "vendorlead.com",
    createdAt: "2024-08-01",
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">View Vendor Lead</h1>
        <Link
          to="/admin/vendor-leads"
          className="text-orange-500 hover:text-orange-600 font-medium"
        >
          &larr; Back to List
        </Link>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label className="block font-medium text-gray-700">Name</label>
            <p className="mt-1 px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-800">
              {vendorData.name}
            </p>
          </div>

          {/* Company Name */}
          <div>
            <label className="block font-medium text-gray-700">Company Name</label>
            <p className="mt-1 px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-800">
              {vendorData.companyName}
            </p>
          </div>

          {/* Company Address */}
          <div>
            <label className="block font-medium text-gray-700">Company Address</label>
            <p className="mt-1 px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-800">
              {vendorData.companyAddress}
            </p>
          </div>

          {/* Category - Multi-select dropdown read-only */}
          <div>
            <label className="block font-medium text-gray-700">Category</label>
            <div className="mt-1 px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-800 min-h-[40px] flex flex-wrap gap-2 items-center">
              {vendorData.category.length > 0 ? (
                vendorData.category.map((cat, index) => (
                  <span key={index} className="px-2 py-1 bg-orange-100 text-orange-700 rounded text-sm">
                    {cat}
                  </span>
                ))
              ) : (
                <span className="text-gray-400 italic">No categories selected</span>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block font-medium text-gray-700">Email</label>
            <p className="mt-1 px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-800">
              {vendorData.email}
            </p>
          </div>

          {/* Phone */}
          <div>
            <label className="block font-medium text-gray-700">Phone</label>
            <p className="mt-1 px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-800">
              {vendorData.phone}
            </p>
          </div>

          {/* Website URL */}
          <div>
            <label className="block font-medium text-gray-700">Website URL</label>
            <p className="mt-1 px-3 py-2 border border-gray-300 rounded bg-gray-50 text-blue-600 underline break-all">
              <a href={vendorData.websiteUrl} target="_blank" rel="noopener noreferrer">
                {vendorData.websiteUrl}
              </a>
            </p>
          </div>

          {/* Created At */}
          <div>
            <label className="block font-medium text-gray-700">Created At</label>
            <p className="mt-1 px-3 py-2 border border-gray-300 rounded bg-gray-50 text-gray-800">
              {vendorData.createdAt}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewVendorLeadsTable;
