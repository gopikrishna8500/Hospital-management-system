// import React, { useState } from "react";

// const BedManagement = () => {
//   const [beds, setBeds] = useState(
//     Array.from({ length: 20 }, (_, i) => ({
//       id: i + 1,
//       bed_number: `B-${String(i + 1).padStart(3, "0")}`,
//       ward: i < 5 ? "General Ward" : i < 10 ? "ICU" : "Private Ward",
//       status: "Available",
//       patient_name: "",
//     }))
//   );

//   const [selectedBed, setSelectedBed] = useState(null);

//   const [form, setForm] = useState({
//     status: "Available",
//     patient_name: "",
//   });

//   /* =========================
//      OPEN UPDATE WINDOW
//   ========================= */

//   const openUpdate = (bed) => {
//     setSelectedBed(bed);

//     setForm({
//       status: bed.status,
//       patient_name: bed.patient_name || "",
//     });
//   };

//   /* =========================
//      FORM CHANGE
//   ========================= */

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value,
//     });
//   };

//   /* =========================
//      UPDATE BED STATUS
//   ========================= */

//   const updateBed = () => {
//     if (!selectedBed) return;

//     if (
//       form.status === "Occupied" &&
//       form.patient_name.trim() === ""
//     ) {
//       alert("Please enter patient name for an occupied bed.");
//       return;
//     }

//     setBeds((currentBeds) =>
//       currentBeds.map((bed) =>
//         bed.id === selectedBed.id
//           ? {
//               ...bed,
//               status: form.status,
//               patient_name:
//                 form.status === "Occupied"
//                   ? form.patient_name
//                   : "",
//             }
//           : bed
//       )
//     );

//     setSelectedBed(null);

//     alert("Bed status updated successfully.");
//   };

//   /* =========================
//      STATUS COLORS
//   ========================= */

//   const getStatusStyle = (status) => {
//     switch (status) {
//       case "Available":
//         return "bg-green-100 text-green-700 border-green-300";

//       case "Occupied":
//         return "bg-red-100 text-red-700 border-red-300";

//       case "Maintenance":
//         return "bg-yellow-100 text-yellow-700 border-yellow-300";

//       default:
//         return "bg-gray-100 text-gray-700 border-gray-300";
//     }
//   };

//   /* =========================
//      COUNTS
//   ========================= */

//   const availableBeds = beds.filter(
//     (bed) => bed.status === "Available"
//   ).length;

//   const occupiedBeds = beds.filter(
//     (bed) => bed.status === "Occupied"
//   ).length;

//   const maintenanceBeds = beds.filter(
//     (bed) => bed.status === "Maintenance"
//   ).length;

//   return (
//     <div className="bg-white p-6 rounded-xl shadow-md">

//       {/* =========================
//           HEADER
//       ========================= */}

//       <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">

//         <div>
//           <h2 className="text-2xl font-bold text-gray-800">
//             Bed Management
//           </h2>

//           <p className="text-gray-500 mt-1">
//             Manage hospital bed availability and patient allocation.
//           </p>
//         </div>

//       </div>

//       {/* =========================
//           SUMMARY
//       ========================= */}

//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">

//         {/* Available */}

//         <div className="bg-green-50 border border-green-200 rounded-xl p-5">

//           <p className="text-sm text-green-600 font-medium">
//             Available Beds
//           </p>

//           <h3 className="text-3xl font-bold text-green-700 mt-2">
//             {availableBeds}
//           </h3>

//         </div>

//         {/* Occupied */}

//         <div className="bg-red-50 border border-red-200 rounded-xl p-5">

//           <p className="text-sm text-red-600 font-medium">
//             Occupied Beds
//           </p>

//           <h3 className="text-3xl font-bold text-red-700 mt-2">
//             {occupiedBeds}
//           </h3>

//         </div>

//         {/* Maintenance */}

//         <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5">

//           <p className="text-sm text-yellow-600 font-medium">
//             Maintenance
//           </p>

//           <h3 className="text-3xl font-bold text-yellow-700 mt-2">
//             {maintenanceBeds}
//           </h3>

//         </div>

//       </div>

//       {/* =========================
//           BED GRID
//       ========================= */}

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">

//         {beds.map((bed) => (

//           <div
//             key={bed.id}
//             className={`border rounded-xl p-5 transition hover:shadow-lg ${getStatusStyle(
//               bed.status
//             )}`}
//           >

//             {/* Bed Number */}

//             <div className="flex justify-between items-center">

//               <h3 className="text-lg font-bold">
//                 {bed.bed_number}
//               </h3>

//               <span className="text-xs font-semibold px-2 py-1 rounded-full bg-white">
//                 {bed.status}
//               </span>

//             </div>

//             {/* Ward */}

//             <p className="text-sm mt-3">
//               <strong>Ward:</strong> {bed.ward}
//             </p>

//             {/* Patient */}

//             {bed.status === "Occupied" && (
//               <p className="text-sm mt-2">
//                 <strong>Patient:</strong>{" "}
//                 {bed.patient_name}
//               </p>
//             )}

//             {/* Update Button */}

//             <button
//               onClick={() => openUpdate(bed)}
//               className="mt-5 w-full bg-teal-600 hover:bg-teal-700 text-white py-2 rounded-lg font-medium transition"
//             >
//               Update Bed
//             </button>

//           </div>

//         ))}

//       </div>

//       {/* =========================
//           UPDATE BED MODAL
//       ========================= */}

//       {selectedBed && (

//         <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">

//           <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">

//             <h2 className="text-2xl font-bold text-gray-800 mb-2">
//               Update Bed Status
//             </h2>

//             <p className="text-gray-500 mb-6">
//               Bed:{" "}
//               <strong>
//                 {selectedBed.bed_number}
//               </strong>
//             </p>

//             {/* Status */}

//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Bed Status
//             </label>

//             <select
//               name="status"
//               value={form.status}
//               onChange={handleChange}
//               className="w-full border border-gray-300 rounded-lg p-3 mb-5 focus:outline-none focus:ring-2 focus:ring-teal-500"
//             >

//               <option value="Available">
//                 Available
//               </option>

//               <option value="Occupied">
//                 Occupied
//               </option>

//               <option value="Maintenance">
//                 Maintenance
//               </option>

//             </select>

//             {/* Patient Name */}

//             {form.status === "Occupied" && (

//               <div>

//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Patient Name
//                 </label>

//                 <input
//                   type="text"
//                   name="patient_name"
//                   value={form.patient_name}
//                   onChange={handleChange}
//                   placeholder="Enter patient name"
//                   className="w-full border border-gray-300 rounded-lg p-3 mb-5 focus:outline-none focus:ring-2 focus:ring-teal-500"
//                 />

//               </div>

//             )}

//             {/* Buttons */}

//             <div className="flex gap-3">

//               <button
//                 onClick={updateBed}
//                 className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold"
//               >
//                 Update
//               </button>

//               <button
//                 onClick={() => setSelectedBed(null)}
//                 className="flex-1 border border-gray-300 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-100"
//               >
//                 Cancel
//               </button>

//             </div>

//           </div>

//         </div>

//       )}

//     </div>
//   );
// };

// export default BedManagement;





import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  BedDouble,
  Users,
  Wrench,
  Search,
  RefreshCw,
  Edit3,
  X,
  CheckCircle2,
  AlertCircle,
  Building2,
  Activity,
  UserRound,
  Save,
} from "lucide-react";
import API from "../api";

const BedManagement = () => {
  const [beds, setBeds] = useState([]);
  const [selectedBed, setSelectedBed] = useState(null);

  const [form, setForm] = useState({
    status: "Available",
    patient_name: "",
    patient_id: "",
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch beds from backend
  const fetchBeds = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/beds");

      const data = response.data?.data || response.data || [];

      setBeds(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Error fetching beds:", err);
      setError(
        err.response?.data?.message ||
          "Unable to load beds. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBeds();
  }, []);

  // Open update modal
  const openUpdate = (bed) => {
    setSelectedBed(bed);

    setForm({
      status: bed.status || "Available",
      patient_name: bed.patient_name || "",
      patient_id: bed.patient_id || "",
    });
  };

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Update bed in database
  const updateBed = async () => {
    if (!selectedBed) return;

    if (
      form.status === "Occupied" &&
      !form.patient_name.trim() &&
      !form.patient_id
    ) {
      alert("Please enter a patient name or patient ID for an occupied bed.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        status: form.status,
        patient_id:
          form.status === "Occupied" && form.patient_id
            ? form.patient_id
            : null,
      };

      await API.put(`/beds/${selectedBed.id}`, payload);

      await fetchBeds();

      setSelectedBed(null);

      alert("Bed status updated successfully.");
    } catch (err) {
      console.error("Error updating bed:", err);

      alert(
        err.response?.data?.message ||
          "Unable to update bed status. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  // Status styling
  const getStatusStyle = (status) => {
    switch (status) {
      case "Available":
        return {
          badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
          dot: "bg-emerald-500",
          card: "border-emerald-100 hover:border-emerald-300",
          icon: "text-emerald-600 bg-emerald-50",
        };

      case "Occupied":
        return {
          badge: "bg-rose-50 text-rose-700 border-rose-200",
          dot: "bg-rose-500",
          card: "border-rose-100 hover:border-rose-300",
          icon: "text-rose-600 bg-rose-50",
        };

      case "Maintenance":
        return {
          badge: "bg-amber-50 text-amber-700 border-amber-200",
          dot: "bg-amber-500",
          card: "border-amber-100 hover:border-amber-300",
          icon: "text-amber-600 bg-amber-50",
        };

      case "Reserved":
        return {
          badge: "bg-blue-50 text-blue-700 border-blue-200",
          dot: "bg-blue-500",
          card: "border-blue-100 hover:border-blue-300",
          icon: "text-blue-600 bg-blue-50",
        };

      default:
        return {
          badge: "bg-slate-100 text-slate-700 border-slate-200",
          dot: "bg-slate-500",
          card: "border-slate-200 hover:border-slate-300",
          icon: "text-slate-600 bg-slate-100",
        };
    }
  };

  // Summary counts
  const availableBeds = beds.filter(
    (bed) => bed.status === "Available"
  ).length;

  const occupiedBeds = beds.filter(
    (bed) => bed.status === "Occupied"
  ).length;

  const maintenanceBeds = beds.filter(
    (bed) => bed.status === "Maintenance"
  ).length;

  const reservedBeds = beds.filter(
    (bed) => bed.status === "Reserved"
  ).length;

  // Search and filter
  const filteredBeds = useMemo(() => {
    return beds.filter((bed) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        String(bed.bed_number || bed.id)
          .toLowerCase()
          .includes(searchText) ||
        String(bed.ward || "")
          .toLowerCase()
          .includes(searchText) ||
        String(bed.patient_name || "")
          .toLowerCase()
          .includes(searchText);

      const matchesStatus =
        statusFilter === "All" || bed.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [beds, search, statusFilter]);

  const summaryCards = [
    {
      title: "Total Beds",
      count: beds.length,
      icon: BedDouble,
      color: "text-blue-700",
      background: "bg-blue-50",
      border: "border-blue-100",
    },
    {
      title: "Available Beds",
      count: availableBeds,
      icon: CheckCircle2,
      color: "text-emerald-700",
      background: "bg-emerald-50",
      border: "border-emerald-100",
    },
    {
      title: "Occupied Beds",
      count: occupiedBeds,
      icon: Users,
      color: "text-rose-700",
      background: "bg-rose-50",
      border: "border-rose-100",
    },
    {
      title: "Maintenance",
      count: maintenanceBeds,
      icon: Wrench,
      color: "text-amber-700",
      background: "bg-amber-50",
      border: "border-amber-100",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-7">

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">

        <div>
          <div className="flex items-center gap-2 text-teal-700 mb-2">
            <Activity size={17} />
            <span className="text-xs font-bold uppercase tracking-[0.18em]">
              Hospital Operations
            </span>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-slate-800">
            Bed Management
          </h1>

          <p className="text-slate-500 mt-2 text-sm md:text-base">
            Monitor bed availability, manage patient allocation and track ward occupancy.
          </p>
        </div>

        <button
          onClick={fetchBeds}
          disabled={loading}
          className="inline-flex items-center justify-center gap-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 px-5 py-3 rounded-xl font-semibold shadow-sm transition disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh Beds
        </button>

      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">

        {summaryCards.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              className={`bg-white rounded-2xl border ${item.border} p-5 shadow-sm hover:shadow-md transition`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    {item.title}
                  </p>

                  <h2 className="text-3xl font-extrabold text-slate-800 mt-3">
                    {loading ? "—" : item.count}
                  </h2>
                </div>

                <div className={`w-12 h-12 rounded-xl ${item.background} flex items-center justify-center`}>
                  <Icon size={24} className={item.color} />
                </div>
              </div>
            </motion.div>
          );
        })}

      </div>

      {/* Occupancy Overview */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 mb-8 shadow-sm">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
          <div>
            <h3 className="font-bold text-slate-800 text-lg">
              Bed Occupancy Overview
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Current distribution of hospital beds.
            </p>
          </div>

          <span className="text-sm font-semibold text-slate-500">
            {loading ? "Loading..." : `${beds.length} Total Beds`}
          </span>
        </div>

        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden flex">
          {beds.length > 0 && (
            <>
              <div
                className="bg-emerald-500 h-full transition-all duration-500"
                style={{ width: `${(availableBeds / beds.length) * 100}%` }}
              />
              <div
                className="bg-rose-500 h-full transition-all duration-500"
                style={{ width: `${(occupiedBeds / beds.length) * 100}%` }}
              />
              <div
                className="bg-amber-400 h-full transition-all duration-500"
                style={{ width: `${(maintenanceBeds / beds.length) * 100}%` }}
              />
              <div
                className="bg-blue-500 h-full transition-all duration-500"
                style={{ width: `${(reservedBeds / beds.length) * 100}%` }}
              />
            </>
          )}
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 mt-5 text-sm">
          {[
            ["Available", "bg-emerald-500", availableBeds],
            ["Occupied", "bg-rose-500", occupiedBeds],
            ["Maintenance", "bg-amber-400", maintenanceBeds],
            ["Reserved", "bg-blue-500", reservedBeds],
          ].map(([label, color, count]) => (
            <div key={label} className="flex items-center gap-2 text-slate-600">
              <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
              <span>{label}</span>
              <strong className="text-slate-800">{loading ? "—" : count}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 md:p-5 mb-6 shadow-sm">

        <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

          <div>
            <h3 className="text-lg font-bold text-slate-800">
              Hospital Beds
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Select a bed to update its allocation status.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">

            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search bed, ward, patient..."
                className="w-full sm:w-64 pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none text-sm"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-3 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-teal-500"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Occupied">Occupied</option>
              <option value="Reserved">Reserved</option>
              <option value="Maintenance">Maintenance</option>
            </select>

          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-rose-700">
          <AlertCircle size={20} className="shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Unable to load beds</p>
            <p className="text-sm mt-1">{error}</p>
            <button
              onClick={fetchBeds}
              className="text-sm underline font-semibold mt-2"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Bed Cards */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="h-52 rounded-2xl bg-slate-200 animate-pulse"
            />
          ))}
        </div>
      ) : filteredBeds.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <BedDouble size={42} className="mx-auto text-slate-300 mb-4" />
          <h3 className="text-lg font-bold text-slate-700">
            No beds found
          </h3>
          <p className="text-slate-500 text-sm mt-2">
            Try changing your search or status filter.
          </p>
        </div>
      ) : (
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.05 } },
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
        >
          {filteredBeds.map((bed) => {
            const style = getStatusStyle(bed.status);

            return (
              <motion.div
                key={bed.id}
                variants={{
                  hidden: { opacity: 0, y: 18 },
                  visible: { opacity: 1, y: 0 },
                }}
                className={`bg-white border ${style.card} rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300`}
              >
                <div className="flex justify-between items-start gap-3">

                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${style.icon}`}>
                    <BedDouble size={24} />
                  </div>

                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-bold ${style.badge}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                    {bed.status}
                  </span>

                </div>

                <h3 className="text-xl font-extrabold text-slate-800 mt-5">
                  {bed.bed_number || `Bed ${bed.id}`}
                </h3>

                <div className="flex items-center gap-2 text-sm text-slate-500 mt-2">
                  <Building2 size={15} />
                  {bed.ward || "Ward not assigned"}
                </div>

                {bed.status === "Occupied" && (
                  <div className="mt-4 bg-rose-50 rounded-xl p-3">
                    <div className="flex items-center gap-2 text-rose-700 text-xs font-semibold mb-1">
                      <UserRound size={14} />
                      Patient Allocation
                    </div>

                    <p className="text-sm font-semibold text-slate-800">
                      {bed.patient_name || (bed.patient_id ? `Patient ID: ${bed.patient_id}` : "Patient assigned")}
                    </p>
                  </div>
                )}

                {bed.status === "Available" && (
                  <div className="mt-4 bg-emerald-50 rounded-xl p-3">
                    <p className="text-xs font-medium text-emerald-700">
                      Ready for patient allocation
                    </p>
                  </div>
                )}

                {bed.status === "Maintenance" && (
                  <div className="mt-4 bg-amber-50 rounded-xl p-3">
                    <p className="text-xs font-medium text-amber-700">
                      Temporarily unavailable
                    </p>
                  </div>
                )}

                {bed.status === "Reserved" && (
                  <div className="mt-4 bg-blue-50 rounded-xl p-3">
                    <p className="text-xs font-medium text-blue-700">
                      Reserved for patient allocation
                    </p>
                  </div>
                )}

                <button
                  onClick={() => openUpdate(bed)}
                  className="mt-5 w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-teal-700 text-white py-3 rounded-xl font-semibold text-sm transition-all duration-300"
                >
                  <Edit3 size={16} />
                  Update Bed
                </button>
              </motion.div>
            );
          })}
        </motion.div>
      )}

      {/* Update Modal */}
      <AnimatePresence>
        {selectedBed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => !saving && setSelectedBed(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 25, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden"
            >

              <div className="bg-linear-to-r from-teal-700 to-teal-500 p-6 text-white flex items-center justify-between">
                <div>
                  <p className="text-teal-100 text-xs font-semibold uppercase tracking-wider">
                    Bed Allocation
                  </p>
                  <h2 className="text-2xl font-bold mt-1">
                    Update Bed Status
                  </h2>
                  <p className="text-teal-100 text-sm mt-1">
                    {selectedBed.bed_number || `Bed ${selectedBed.id}`}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedBed(null)}
                  disabled={saving}
                  className="w-10 h-10 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition"
                >
                  <X size={21} />
                </button>
              </div>

              <div className="p-6">

                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Bed Status
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full border border-slate-200 rounded-xl p-3.5 mb-5 outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                >
                  <option value="Available">Available</option>
                  <option value="Occupied">Occupied</option>
                  <option value="Reserved">Reserved</option>
                  <option value="Maintenance">Maintenance</option>
                </select>

                {form.status === "Occupied" && (
                  <>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Patient ID
                    </label>

                    <input
                      type="number"
                      name="patient_id"
                      value={form.patient_id}
                      onChange={handleChange}
                      placeholder="Enter registered patient ID"
                      className="w-full border border-slate-200 rounded-xl p-3.5 mb-2 outline-none focus:ring-2 focus:ring-teal-500"
                    />

                    <p className="text-xs text-slate-500 mb-5">
                      Enter the patient's existing database ID.
                    </p>
                  </>
                )}

                <div className="bg-slate-50 rounded-xl p-4 mb-6 flex items-start gap-3">
                  <AlertCircle size={19} className="text-teal-700 shrink-0 mt-0.5" />
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Changing the bed status will update the hospital database.
                    When marking a bed as occupied, select a valid patient ID.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">

                  <button
                    onClick={updateBed}
                    disabled={saving}
                    className="flex-1 flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white py-3.5 rounded-xl font-bold transition disabled:opacity-60"
                  >
                    {saving ? (
                      <RefreshCw size={18} className="animate-spin" />
                    ) : (
                      <Save size={18} />
                    )}
                    {saving ? "Updating..." : "Save Changes"}
                  </button>

                  <button
                    onClick={() => setSelectedBed(null)}
                    disabled={saving}
                    className="flex-1 border border-slate-200 text-slate-600 hover:bg-slate-50 py-3.5 rounded-xl font-semibold transition disabled:opacity-60"
                  >
                    Cancel
                  </button>

                </div>

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default BedManagement;
