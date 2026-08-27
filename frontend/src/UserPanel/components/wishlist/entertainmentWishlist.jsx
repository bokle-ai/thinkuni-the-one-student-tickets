import { Trash2, ShoppingCart } from "lucide-react";
import useWishlistStore from "../../store/wishlistStore";

const EntertainmentWishlist = ({ products }) => {
  const deleteProduct = useWishlistStore(state => state.deleteProduct);

  const handleDelete = (id) => {
    deleteProduct(id, "Entertainment");
  };

  return (
    <div className="">
      <div className="border rounded-md overflow-hidden shadow-md mb-4">
         <div className="hidden sm:grid grid-cols-12 bg-gray-100 p-4 text-sm font-medium">
           <div className="col-span-6 text-gray-700">Product</div>
          <div className="col-span-2 text-center text-gray-700">Price</div>
           <div className="col-span-2 text-center text-gray-700">Add to Cart</div>
           <div className="col-span-1 text-center text-gray-700">Remove</div>
         </div>

        {products.length === 0 ? (
          <div className="flex items-center justify-center h-40">
            <p className="text-sm text-gray-500">No Products found</p>
          </div>
        ) : (
          products.map((product) => (
            <div key={product._id} className="grid grid-cols-1 sm:grid-cols-12 p-4 border-t items-center gap-3">
                 <div className="sm:col-span-6 flex items-center gap-4 flex-col sm:flex-row">
                   <div className="flex items-center gap-4 flex-col sm:flex-row text-center sm:text-left">
                     <img
                       src={product.thumbnail}
                       alt={product.name}
                       width={80}
                       height={80}
                       className="object-contain"
                     />
                     <div>
                       <h3 className="text-sm line-clamp-1 lg:line-clamp-none font-medium text-black-100">
                         {product.eventName}
                       </h3>
                     </div>
                   </div>
                 </div>
                 <div className="sm:col-span-2 text-center text-sm font-medium text-black">
                   Rs. {product.ticketTypes[0].price} Onwards
                 </div>

                <div className="sm:col-span-2 text-center">
                  <button onClick={() => window.location.href = `/entertainment/buy-ticket/${product._id}`} className=" text-xs  text-brand px-2 py-2 rounded-lg hover:text-brand/90">
                    {<ShoppingCart />}
                  </button>
                </div>
              <div className="sm:col-span-1 flex justify-center">
                <button
                  onClick={() => handleDelete(product._id)}
                  className="p-2 text-gray-500 hover:text-red-500 transition"
                >
                  <Trash2 className="h-[18px] w-[18px]" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EntertainmentWishlist;






