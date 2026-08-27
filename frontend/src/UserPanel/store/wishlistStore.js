import { create } from "zustand";
import { persist } from "zustand/middleware";
import { getWishList, removeFromWishlist } from "../../Webhooks/UserPanelAPI/wishlist";

const useWishlistStore = create(
    persist(
        (set, get) => ({
            isLoading: false,
            products: [],
            categorizedProducts: {
                Fashion: [],
                Food: [],
                Education: [],
                Stays: [],
                Entertainment: [],
                Careers: [],
            },

            fetchWishlist: async () => {
                set({ isLoading: true });
                try {
                    const data = await getWishList();
                    const products = data.data;

                    const categorized = {
                        Fashion: [],
                        Food: [],
                        Education: [],
                        Stays: [],
                        Entertainment: [],
                        Careers: [],
                    };

                    products.forEach((product) => {
                        const cat = product.category;
                        if (categorized[cat]) {
                            categorized[cat].push(product);
                        }
                    });

                    set({
                        products,
                        categorizedProducts: categorized,
                    });
                } catch (error) {
                    console.error("Fetch wishlist failed:", error);
                } finally {
                    set({ isLoading: false });
                }
            },

            deleteProduct: async (id, category) => {
                const current = get().categorizedProducts[category];
                const updated = current.filter((p) => p._id !== id);

                set((state) => ({
                    categorizedProducts: {
                        ...state.categorizedProducts,
                        [category]: updated,
                    },
                    products: state.products.filter((p) => p._id !== id),
                }));

                try {
                    await removeFromWishlist(id);
                } catch (err) {
                    console.error("Delete failed:", err);
                }
            },
        }),
        {
            name: "wishlist-storage",
            partialize: (state) => ({
                products: state.products,
                categorizedProducts: state.categorizedProducts,
            }),
        }
    )
);

export default useWishlistStore;
