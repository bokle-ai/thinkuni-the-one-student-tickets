import { useState } from 'react';

export default function UpdateEvent() {
  const [status, setStatus] = useState('approved');
  const [rejectionReason, setRejectionReason] = useState('');
  const [productData, setProductData] = useState({
    createdBy: 'John Doe',
    createdAt: '2025-04-10T14:32:00Z',
    productDetails: JSON.stringify({
      id: 'prod_123456',
      name: 'Sample Product',
      description: 'This is a sample product description',
      price: 99.99,
      category: 'Electronics',
      inventory: 50
    }, null, 2),
    previewLink: 'https://example.com/products/preview/123456'
  });

  const handleStatusChange = (e) => {
    setStatus(e.target.value);
  };

  const handleRejectionReasonChange = (e) => {
    setRejectionReason(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedData = {
      ...productData,
      status,
      ...(status === 'not-approved' && { rejectionReason })
    };
    console.log('Saving changes:', updatedData);
  };

  return (
    <main className="flex-1 bg-gray-50 p-6 overflow-auto">
      <h2 className="text-2xl font-semibold mb-6">Update Event</h2>
      <form className="space-y-6" onSubmit={handleSubmit}>
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition duration-300">
          <div className="flex flex-col space-y-4">
            <div>
              <label className="block font-medium text-gray-700">Created By</label>
              <input 
                type="text" 
                className="mt-1 w-full border border-gray-300 rounded px-3 py-2" 
                value={productData.createdBy} 
                readOnly 
              />
            </div>
            <div>
              <label className="block font-medium text-gray-700">Created At</label>
              <input 
                type="text" 
                className="mt-1 w-full bg-gray-100 border border-gray-300 rounded px-3 py-2 cursor-not-allowed" 
                value={new Date(productData.createdAt).toLocaleString()} 
                disabled 
              />
            </div>
            
            <div>
              <label className="block font-medium text-gray-700">Event Detail</label>
              <textarea 
                className="mt-1 w-full border border-gray-300 rounded px-3 py-2 h-40 font-mono text-sm"
                value={productData.productDetails}
                readOnly
              />
            </div>
            
            <div>
              <label className="block font-medium text-gray-700">Event Preview Link</label>
              <div className="flex mt-1">
                <input 
                  type="text" 
                  className="w-full border border-gray-300 rounded-l px-3 py-2" 
                  value={productData.previewLink} 
                  readOnly 
                />
                <a 
                  href={productData.previewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600 flex items-center justify-center"
                >
                  View
                </a>
              </div>
            </div>
            
            <div>
              <label className="block font-medium text-gray-700 mb-2">Status</label>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    id="status-approved" 
                    name="status" 
                    value="approved"
                    checked={status === 'approved'}
                    onChange={handleStatusChange}
                    className="h-4 w-4 text-orange-500 focus:ring-orange-500" 
                  />
                  <label htmlFor="status-approved" className="ml-2 text-gray-700">
                    Approved
                  </label>
                </div>
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    id="status-not-approved" 
                    name="status" 
                    value="not-approved"
                    checked={status === 'not-approved'}
                    onChange={handleStatusChange}
                    className="h-4 w-4 text-orange-500 focus:ring-orange-500" 
                  />
                  <label htmlFor="status-not-approved" className="ml-2 text-gray-700">
                    Not Approved
                  </label>
                </div>
              </div>
            </div>
            
            {status === 'not-approved' && (
              <div>
                <label className="block font-medium text-gray-700">Reason for Rejection</label>
                <textarea 
                  className="mt-1 w-full border border-gray-300 rounded px-3 py-2 h-24"
                  placeholder="Please provide reasons why this product was not approved..."
                  value={rejectionReason}
                  onChange={handleRejectionReasonChange}
                />
              </div>
            )}
          </div>

          <div className="mt-6 text-right">
            <button
              type="submit"
              className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600"
            >
              Save Changes
            </button>
          </div>
        </div>
      </form>
    </main>
  );
}