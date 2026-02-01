import axios from "axios";
import { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";

// Configure axios base URL from environment variable or default
axios.defaults.baseURL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function MenuManagement() {
    const [menu, setMenu] = useState([]);
    const [search, setSearch] = useState("");
    const debouncedSearch = useDebounce(search, 300);

    useEffect(() => {
        const fetchMenu = async () => {
            try {
                const url = debouncedSearch
                    ? `/api/menu/search?q=${debouncedSearch}`
                    : `/api/menu`;
                const res = await axios.get(url);
                setMenu(res.data);
            } catch (error) {
                console.error("Failed to fetch menu:", error);
            }
        };
        fetchMenu();
    }, [debouncedSearch]);

    const toggleAvailability = async (id) => {
        const oldMenu = [...menu];

        // Optimistically update the UI
        setMenu(menu.map(item =>
            item._id === id ? { ...item, isAvailable: !item.isAvailable } : item
        ));

        try {
            await axios.patch(`/api/menu/${id}/availability`);
        } catch (error) {
            // Revert if the API call fails
            setMenu(oldMenu);
            alert("Failed to update availability. Reverting changes.");
            console.error("Patch error:", error);
        }
    };

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6 text-slate-800">Menu Management</h1>

            <div className="mb-8">
                <input
                    type="text"
                    placeholder="Search items..."
                    className="w-full max-w-md px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all border-solid border-2"
                    onChange={e => setSearch(e.target.value)}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {menu.map(item => (
                    <div key={item._id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow border-solid border">
                        <h3 className="font-semibold text-lg text-slate-900">{item.name}</h3>
                        <p className="text-slate-500 text-sm mt-1">{item.category}</p>
                        <div className="mt-4 flex justify-between items-center">
                            <span className="text-primary-600 font-bold">${item.price}</span>
                            <button
                                onClick={() => toggleAvailability(item._id)}
                                className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${item.isAvailable
                                        ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                        : 'bg-red-100 text-red-700 hover:bg-red-200'
                                    }`}
                            >
                                {item.isAvailable ? 'Available' : 'Out of Stock'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {menu.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                    No menu items found.
                </div>
            )}
        </div>
    );
}
