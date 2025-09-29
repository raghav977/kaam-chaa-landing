"use client"
import { fetchCategories } from "@/app/redux/slices/categorySlice";
import { fetchServiceByStatus } from "@/app/redux/slices/serviceSlice";
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";

export default function PendingList() {
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const dispatch = useDispatch();

    const { list, loading, error } = useSelector((state) => state.service);
    const categories = useSelector((state)=>state.category.list);

//     const handleAccept = async(service) => {
//     try {
//         console.log("This is service", service);
//         console.log("This is service id", service.id);
//         console.log("This is service provider id", service.provider?.id);

//         const payload = {
//             serviceId: service.id
//         };

//         const response = await fetch("http://localhost:3024/services/approve-service", {
//             method: "POST",
//             credentials: "include",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(payload)
//         });

//         if (!response.ok) {
//             const errorData = await response.json();
//             console.error("Error approving service:", errorData);
//             return;
//         }

//         const data = await response.json();
//         console.log("Service approved successfully:", data);
//         dispatch(fetchServiceByStatus("approved"));

//     } catch (err) {
//         console.error("An error occurred while approving the service:", err);
//     }
// };


    useEffect(() => {
        dispatch(fetchServiceByStatus("approved"));
        dispatch(fetchCategories());
    }, [dispatch]);

    
    const filteredList = list.filter((service) => {
        console.log("This is services",service.provider.name);
        const matchesName = service.provider.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategory ? service.name === selectedCategory : true;
        return matchesName && matchesCategory;
    });

    return (
        <div className="mt-8">
            <div className="mb-6 flex gap-3 items-center">
                <input
                    type="text"
                    className="border border-green-200 rounded-xl p-2 text-lg flex-1 focus:ring-2 focus:ring-green-400"
                    placeholder="Search by Name"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select
                    className="border border-green-200 rounded-xl p-2 text-lg focus:ring-2 focus:ring-green-400"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                >
                    <option value="">All Categories</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.name}>
                            {cat.name}
                        </option>
                    ))}
                </select>
            </div>

            {loading && <p>Loading...</p>}
            {error && <p className="text-red-500">{error}</p>}

            <table className="w-full border-collapse">
                <thead className="bg-green-50">
                    <tr>
                        <th className="p-2 border">Service Id</th>
                        <th className="p-2 border">Service Name</th>
                        <th className="p-2 border">Description</th>
                        <th className="p-2 border">Document URL</th>
                        <th className="p-2 border">Service Provider Name</th>
                        <th className="p-2 border">Category</th>
                        <th className="p-2 border">Status</th>
                        <th className="p-2 border">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredList.length === 0 && (
                        <tr>
                            <td colSpan="8" className="p-2 text-center">
                                No services found.
                            </td>
                        </tr>
                    )}
                    {filteredList.map((service) => (
                        <tr key={service.id} className="hover:bg-green-50">
                            <td className="p-2 border">{service.id}</td>
                            <td className="p-2 border">{service.name}</td>
                            <td className="p-2 border">{service.description}</td>
                            <td className="p-2 border">
                                {service.documents && service.documents.length > 0
                                    ? service.documents.map((doc, index) => (
                                          <a
                                              key={index}
                                              href={doc}
                                              target="_blank"
                                              rel="noopener noreferrer"
                                              className="block text-blue-500 underline"
                                          >
                                              {doc}
                                          </a>
                                      ))
                                    : "No documents"}
                            </td>
                            <td className="p-2 border">{service.provider?.name || "N/A"}</td>
                            <td className="p-2 border">{service.category || "N/A"}</td>
                            <td className="p-2 border">{service.status}</td>
                            <td className="p-2 border flex items-center justify-around">
                                <button
                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                >
                                    Reject
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
