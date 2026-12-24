import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Trash2, Search, RefreshCw, EyeOff, Eye, Inbox } from "lucide-react";
import Loader from "./Loader";

const InquiryData = ({ title = "Recent Customer Inquiries" }) => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [expandedMessageId, setExpandedMessageId] = useState(null);
  const api = import.meta.env.VITE_API_URL;

  const fetchInquiries = useCallback(async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${api}/inquiry/getall`);
      setInquiries(Array.isArray(res.data?.inquiries) ? res.data.inquiries : []);
    } catch (err) {
      console.error("Failed to fetch inquiries:", err);
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  }, [api]);

  useEffect(() => {
    fetchInquiries();
  }, [fetchInquiries]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete this inquiry?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it",
      cancelButtonText: "Cancel",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${api}/inquiry/delete/${id}`, {
        withCredentials: true,
      });
      setInquiries((prev) => prev.filter((inq) => inq._id !== id));
      Swal.fire({
        title: "Deleted!",
        text: "The inquiry has been removed.",
        icon: "success",
        confirmButtonColor: "#10b981",
      });
    } catch {
      Swal.fire({
        title: "Error!",
        text: "Failed to delete the inquiry.",
        icon: "error",
        confirmButtonColor: "#dc2626",
      });
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const filteredInquiries = inquiries.filter((inquiry) =>
    [
      inquiry.name,
      inquiry.email,
      inquiry.phone,
      inquiry.location,
      inquiry.service,
      inquiry.message,
    ].some((field) =>
      String(field || "")
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    )
  );

  const toggleMessage = (id) => {
    setExpandedMessageId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-white rounded-xl border border-neutral-200/80 shadow-sm overflow-hidden">
      {/* Table Header & Search Toolbar */}
      <div className="p-4 sm:p-5 border-b border-neutral-100 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-neutral-900 tracking-tight">
            {title}
          </h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            Showing{" "}
            <span className="font-semibold text-neutral-800">
              {filteredInquiries.length}
            </span>{" "}
            of {inquiries.length} total inquiries
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="text"
              placeholder="Search name, email, phone..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-colors"
            />
          </div>

          <button
            type="button"
            onClick={fetchInquiries}
            title="Refresh inquiries"
            className="p-2 rounded-lg border border-neutral-200 text-neutral-600 hover:text-red-600 hover:border-red-300 bg-white transition-colors cursor-pointer shrink-0"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px] text-sm text-left border-collapse">
          <thead>
            <tr className="bg-neutral-900 text-neutral-100 text-[11px] uppercase tracking-[0.1em]">
              <th className="px-4 py-3 font-semibold w-12">#</th>
              <th className="px-4 py-3 font-semibold">Name</th>
              <th className="px-4 py-3 font-semibold">Email</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Phone</th>
              <th className="px-4 py-3 font-semibold">Location</th>
              <th className="px-4 py-3 font-semibold">Service</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Project Type</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Plot Size</th>
              <th className="px-4 py-3 font-semibold min-w-[200px]">Message</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Date</th>
              <th className="px-4 py-3 font-semibold text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-neutral-100">
            {loading && (
              <tr>
                <td colSpan={11} className="px-4 py-6">
                  <Loader compact label="Loading inquiries..." />
                </td>
              </tr>
            )}

            {!loading && filteredInquiries.length === 0 && (
              <tr>
                <td colSpan={11} className="px-4 py-12 text-center">
                  <Inbox
                    size={32}
                    className="mx-auto text-neutral-300 mb-2"
                  />
                  <p className="text-sm font-medium text-neutral-600">
                    No matching inquiries found
                  </p>
                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      className="mt-2 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Clear search
                    </button>
                  )}
                </td>
              </tr>
            )}

            {!loading &&
              filteredInquiries.map((inquiry, index) => {
                const msg = String(inquiry.message || "");
                const isExpanded = expandedMessageId === inquiry._id;

                return (
                  <tr
                    key={inquiry._id || index}
                    className="hover:bg-red-50/40 transition-colors"
                  >
                    <td className="px-4 py-3.5 text-xs font-mono text-neutral-400">
                      {String(index + 1).padStart(2, "0")}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-neutral-900 whitespace-nowrap">
                      {inquiry.name || "—"}
                    </td>
                    <td className="px-4 py-3.5 text-neutral-600">
                      {inquiry.email || "—"}
                    </td>
                    <td className="px-4 py-3.5 text-neutral-700 whitespace-nowrap font-mono text-xs">
                      {inquiry.phone || "—"}
                    </td>
                    {/* Fixed swapped Location & Service columns */}
                    <td className="px-4 py-3.5 text-neutral-600">
                      {inquiry.location || "—"}
                    </td>
                    <td className="px-4 py-3.5">
                      {inquiry.service ? (
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-red-700 border border-red-100 whitespace-nowrap">
                          {inquiry.service}
                        </span>
                      ) : (
                        <span className="text-neutral-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-neutral-600 whitespace-nowrap">
                      {inquiry.projectType || "—"}
                    </td>
                    <td className="px-4 py-3.5 text-neutral-600 whitespace-nowrap">
                      {inquiry.plotSize || "—"}
                    </td>
                    <td className="px-4 py-3.5 text-neutral-600 max-w-xs">
                      {msg ? (
                        <div>
                          <p className={isExpanded ? "" : "line-clamp-2"}>
                            {msg}
                          </p>
                          {msg.length > 90 && (
                            <button
                              type="button"
                              onClick={() => toggleMessage(inquiry._id)}
                              className="mt-1 text-red-600 hover:text-red-800 text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
                            >
                              {isExpanded ? (
                                <>
                                  <EyeOff size={13} />
                                  Show less
                                </>
                              ) : (
                                <>
                                  <Eye size={13} />
                                  Read more
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      ) : (
                        <span className="text-neutral-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-neutral-500 whitespace-nowrap">
                      {formatDate(inquiry.createdAt)}
                    </td>
                    <td className="px-4 py-3.5 text-center">
                      <button
                        type="button"
                        onClick={() => handleDelete(inquiry._id)}
                        title="Delete inquiry"
                        aria-label="Delete inquiry"
                        className="p-2 rounded-lg text-neutral-400 hover:text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InquiryData;
