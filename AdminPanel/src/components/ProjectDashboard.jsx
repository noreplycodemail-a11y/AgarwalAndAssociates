import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FiEdit, FiTrash2, FiEye } from "react-icons/fi";
import { MapPin, Plus, Search, RefreshCw, FolderOpenDot } from "lucide-react";
import ProjectModal from "./ProjectModal";
import ProjectDetailModal from "./ProjectDetailModal";
import Loader from "./Loader";

const ProjectDashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const api = import.meta.env.VITE_API_URL;

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${api}/project/getall`);
      setProjects(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setProjects([]);
    } finally {
      setLoading(false);
    }
  }, [api]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Delete this project?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) return;

    try {
      await axios.delete(`${api}/project/delete/${id}`, {
        withCredentials: true,
      });
      setProjects((prev) => prev.filter((p) => p._id !== id));
      Swal.fire("Deleted!", "The project has been deleted.", "success");
    } catch (error) {
      console.error("Error deleting project:", error);
      Swal.fire("Error!", "Failed to delete project.", "error");
    }
  };

  const handleAdd = () => {
    setSelectedProject(null);
    setIsFormOpen(true);
  };

  const handleEdit = (project) => {
    setSelectedProject(project);
    setIsFormOpen(true);
  };

  const handleView = (projectId) => {
    setSelectedProject(projectId);
    setIsDetailModalOpen(true);
  };

  const handleCloseDetailModal = () => {
    setIsDetailModalOpen(false);
    setSelectedProject(null);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    fetchProjects();
  };

  const filteredProjects = projects.filter((project) =>
    [project.title, project.location, project.category, project.type].some(
      (field) =>
        String(field || "")
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="p-2 sm:p-4 space-y-5">
      {/* Clean Header Bar */}
      <div className="bg-white rounded-xl border border-neutral-200/80 shadow-sm p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Project Management
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Showing{" "}
            <span className="font-semibold text-neutral-800">
              {filteredProjects.length}
            </span>{" "}
            of {projects.length} total projects
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:flex-none sm:w-60">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
            />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-sm bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500/30 focus:border-red-500 transition-colors"
            />
          </div>

          <button
            type="button"
            onClick={fetchProjects}
            title="Refresh projects"
            aria-label="Refresh projects"
            className="p-2.5 rounded-lg border border-neutral-200 bg-white text-neutral-600 hover:text-red-600 hover:border-red-300 transition-colors cursor-pointer shrink-0"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className="inline-flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-sm transition-colors cursor-pointer shrink-0"
          >
            <Plus size={16} />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Branded Loader */}
      {loading && (
        <div className="bg-white rounded-xl border border-neutral-200/80 shadow-sm">
          <Loader
            label="Loading projects..."
            sublabel="Fetching your architectural portfolio"
          />
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredProjects.length === 0 && (
        <div className="bg-white rounded-xl border border-neutral-200/80 py-14 px-4 text-center">
          <FolderOpenDot size={36} className="mx-auto text-neutral-300 mb-3" />
          <p className="text-base font-semibold text-neutral-700">
            {searchTerm ? "No matching projects found" : "No projects yet"}
          </p>
          <p className="text-sm text-neutral-500 mt-1">
            {searchTerm
              ? "Try a different keyword or clear the search."
              : "Click Add Project to publish your first project."}
          </p>
        </div>
      )}

      {/* Balanced Equal-Height Project Cards Grid */}
      {!loading && filteredProjects.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => {
            const category = project.type || project.category;
            return (
              <div
                key={project._id}
                className="group bg-white rounded-xl border border-neutral-200/80 shadow-sm hover:shadow-md hover:border-red-200 flex flex-col h-full overflow-hidden transition-all duration-200"
              >
                {/* Image Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100">
                  <img
                    src={project.mainImageUrl}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {category && (
                    <span className="absolute top-3 left-3 text-[10px] font-semibold uppercase tracking-wider bg-neutral-950/75 backdrop-blur-sm text-white px-2.5 py-1 rounded-md">
                      {category}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-4 flex flex-col flex-grow">
                  <div className="flex-grow mb-4">
                    <h3
                      title={project.title}
                      className="font-semibold text-[15px] text-neutral-900 leading-snug line-clamp-2 min-h-[2.6rem]"
                    >
                      {project.title}
                    </h3>
                    {project.location && (
                      <p className="flex items-center gap-1 text-xs text-neutral-500 mt-1.5 truncate">
                        <MapPin size={12} className="text-red-500 shrink-0" />
                        <span className="truncate">{project.location}</span>
                      </p>
                    )}
                  </div>

                  {/* Perfectly Aligned Equal-Width Action Buttons (Zero Clipping) */}
                  <div className="pt-3 border-t border-neutral-100 grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => handleView(project._id)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white transition-colors cursor-pointer"
                    >
                      <FiEye size={13} className="shrink-0" />
                      <span>View</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleEdit(project)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white transition-colors cursor-pointer"
                    >
                      <FiEdit size={13} className="shrink-0" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(project._id)}
                      className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                    >
                      <FiTrash2 size={13} className="shrink-0" />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {isFormOpen && (
        <ProjectModal projectData={selectedProject} onClose={handleCloseForm} />
      )}
      {isDetailModalOpen && (
        <ProjectDetailModal
          projectId={selectedProject}
          onClose={handleCloseDetailModal}
        />
      )}
    </div>
  );
};

export default ProjectDashboard;
