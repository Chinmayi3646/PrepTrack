
import "./ApplicationForm.css";

function ApplicationForm({
  editingApplication,
  onSubmit,
  onCancel,
  saving,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const applicationData = {
      company: formData.get("company").trim(),
      role: formData.get("role").trim(),
      applicationDate: formData.get("applicationDate"),
      status: formData.get("status"),
      interviewDate: formData.get("interviewDate") || null,
      notes: formData.get("notes").trim(),
    };

    onSubmit(applicationData);
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <form className="application-form" onSubmit={handleSubmit}>
      <h2>
        {editingApplication ? "Edit Application" : "Add New Application"}
      </h2>

      <label>Company Name</label>
      <input
        name="company"
        defaultValue={editingApplication?.company || ""}
        placeholder="e.g. Google"
        required
      />

      <label>Job Role</label>
      <input
        name="role"
        defaultValue={editingApplication?.role || ""}
        placeholder="e.g. Software Developer"
        required
      />

      <label>Application Date</label>
      <input
        type="date"
        name="applicationDate"
        defaultValue={
          editingApplication?.applicationDate
            ? new Date(editingApplication.applicationDate)
                .toISOString()
                .split("T")[0]
            : today
        }
        required
      />

      <label>Status</label>
      <select
        name="status"
        defaultValue={editingApplication?.status || "Applied"}
      >
        <option value="Applied">Applied</option>
        <option value="Assessment">Assessment</option>
        <option value="Interview">Interview</option>
        <option value="Selected">Selected</option>
        <option value="Rejected">Rejected</option>
      </select>

      <label>Interview Date</label>
      <input
        type="date"
        name="interviewDate"
        defaultValue={
          editingApplication?.interviewDate
            ? new Date(editingApplication.interviewDate)
                .toISOString()
                .split("T")[0]
            : ""
        }
      />

      <label>Notes</label>
      <textarea
        name="notes"
        defaultValue={editingApplication?.notes || ""}
        placeholder="Add any additional details..."
        rows="3"
      />

      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving
            ? "Saving..."
            : editingApplication
              ? "Update Application"
              : "Save Application"}
        </button>

        <button type="button" className="cancel-btn" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ApplicationForm;
