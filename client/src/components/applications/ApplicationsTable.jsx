
import { useState } from "react";
import "./ApplicationsTable.css";

function ApplicationsTable({
  applications,
  loading,
  onEdit,
  onDelete,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  const filteredApplications = applications.filter((application) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      application.company.toLowerCase().includes(search) ||
      application.role.toLowerCase().includes(search);

    const matchesStatus =
      selectedStatus === "All" ||
      application.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return <p>Loading applications...</p>;
  }

  return (
    <div className="applications-table-container">
      <h2>Recent Applications</h2>

      <div className="application-filters">
        <input
          type="text"
          placeholder="Search company or role..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />

        <select
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Assessment">Assessment</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      {filteredApplications.length === 0 ? (
        <p>No matching applications found.</p>
      ) : (
        <table className="applications-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Applied Date</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredApplications.map((application) => (
              <tr key={application._id}>
                <td>{application.company}</td>
                <td>{application.role}</td>
                <td>
                  {new Date(
                    application.applicationDate
                  ).toLocaleDateString()}
                </td>
                <td>
                  <span
                    className={`status-badge ${application.status.toLowerCase()}`}
                  >
                    {application.status}
                  </span>
                </td>
                <td>
                  <button
                    className="edit-btn"
                    onClick={() => onEdit(application)}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => onDelete(application._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ApplicationsTable;
