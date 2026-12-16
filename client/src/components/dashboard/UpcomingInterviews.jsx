
import "./UpcomingInterviews.css";

function UpcomingInterviews({ applications = [] }) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const upcomingInterviews = applications
    .filter((application) => {
      if (
        application.status !== "Interview" ||
        !application.interviewDate
      ) {
        return false;
      }

      const interviewDate = new Date(application.interviewDate);
      interviewDate.setHours(0, 0, 0, 0);

      return interviewDate >= today;
    })
    .sort(
      (a, b) =>
        new Date(a.interviewDate) - new Date(b.interviewDate)
    );

  return (
    <section className="upcoming-interviews">
      <h2>Upcoming Interviews</h2>

      {upcomingInterviews.length === 0 ? (
        <p className="no-interviews">
          No upcoming interviews scheduled.
        </p>
      ) : (
        <div className="interview-list">
          {upcomingInterviews.map((application) => (
            <div
              className="interview-card"
              key={application._id}
            >
              <div>
                <h3>{application.company}</h3>
                <p>{application.role}</p>
              </div>

              <span className="interview-date">
                {new Date(
                  application.interviewDate
                ).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default UpcomingInterviews;
