
import { useEffect, useState } from "react";

import Sidebar from "./components/layout/Sidebar";
import TopBar from "./components/layout/TopBar";
import StatsGrid from "./components/dashboard/StatsGrid";
import UpcomingInterviews from "./components/dashboard/UpcomingInterviews";

import ApplicationsTable from "./components/applications/ApplicationsTable";
import ApplicationForm from "./components/applications/ApplicationForm";

import {
  getApplications,
  createApplication,
  updateApplication,
  deleteApplication,
} from "./services/applicationService";

import "./App.css";

function App() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingApplication, setEditingApplication] = useState(null);
  const [error, setError] = useState("");

  const fetchApplications = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getApplications();
      setApplications(result.data || []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load applications."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleSave = async (applicationData) => {
    try {
      setSaving(true);
      setError("");

      if (editingApplication) {
        await updateApplication(
          editingApplication._id,
          applicationData
        );
      } else {
        await createApplication(applicationData);
      }

      setShowForm(false);
      setEditingApplication(null);

      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save application."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (application) => {
    setEditingApplication(application);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      setError("");
      await deleteApplication(id);
      await fetchApplications();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete application."
      );
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingApplication(null);
  };

  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <TopBar />

        <div className="dashboard-content">
          <div className="page-heading">
            <div>
              <h1>Dashboard</h1>
              <p>Track your placement journey in one place.</p>
            </div>

            <button
              className="add-application-btn"
              onClick={() => {
                setEditingApplication(null);
                setShowForm(true);
              }}
            >
              + Add Application
            </button>
          </div>

          {error && <p className="error-message">{error}</p>}

          {showForm && (
            <ApplicationForm
              editingApplication={editingApplication}
              onSubmit={handleSave}
              onCancel={handleCancel}
              saving={saving}
            />
          )}

          <StatsGrid applications={applications} />

          <ApplicationsTable
            applications={applications}
            loading={loading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          <UpcomingInterviews applications={applications} />
        </div>
      </main>
    </div>
  );
}

export default App;
