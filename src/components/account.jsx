const Account = () => {
  return (
    <div className="app-wrapper">
      <div className="mobile-container">
        <h2>Account Settings</h2>

        <div style={{ display: "flex", gap: "15px", alignItems: "center", margin: "20px 0" }}>
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            style={{ borderRadius: "50%" }}
          />
          <div>
            <h3>Marry Doe</h3>
            <p>marry@gmail.com</p>
          </div>
        </div>

        <p style={{ fontSize: "14px", color: "#555" }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy
          Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat.
        </p>
      </div>
    </div>
  );
};

export default Account;
