import PageWrapper from "../components/PageWrapper";
import dashboardBg from "../assets/dashboard-bg.jpg";

function Dashboard() {
  return (
    <PageWrapper background={dashboardBg}>
      <div style={centerWrapper}>
        <div style={glassCard}>
          <h1 style={title}>
            📊 Glass Shop Dashboard
          </h1>

          <p style={subtitle}>
            Welcome to your smart inventory management system
          </p>

          <div style={quickInfo}>
            <span>✔ Real-time Stock</span>
            <span>✔ AI Assistance</span>
            <span>✔ Easy Management</span>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}

/* ---------- STYLES ---------- */

const centerWrapper = {
  minHeight: "calc(100vh - 60px)", // adjust if navbar height differs
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const glassCard = {
  width: "600px",
  padding: "40px",
  borderRadius: "16px",
  background: "rgba(0, 0, 0, 0.45)",
  backdropFilter: "blur(14px)",
  color: "white",
  textAlign: "center",
  boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
};

const title = {
  fontSize: "32px",
  marginBottom: "10px",
};

const subtitle = {
  fontSize: "16px",
  opacity: 0.9,
  marginBottom: "25px",
};

const quickInfo = {
  display: "flex",
  justifyContent: "space-around",
  fontSize: "14px",
  opacity: 0.85,
};

export default Dashboard;
