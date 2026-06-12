function SystemStatus() {

  const status = "Online";

  return (

    <div className="card">

      <h2>
        🖥 System Status
      </h2>

      <p>
        Status:
        🟢 {status}
      </p>

      <p>
        Database:
        Local Storage
      </p>

      <p>
        Framework:
        React JS
      </p>

      <p>
        Last Sync:
        Just Now
      </p>

    </div>

  );

}

export default SystemStatus;