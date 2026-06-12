function Login({ onLogin }) {

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}
    >

      <div
        style={{
          width: "400px",
          padding: "40px",
          background: "#1e293b",
          borderRadius: "20px",
          boxShadow:
            "0 0 40px rgba(34,197,94,0.25)"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            marginBottom: "30px"
          }}
        >
          💊 Pharmacy Inventory
        </h1>

        <input
          type="text"
          placeholder="Username"
        />

        <br /><br />

        <input
          type="password"
          placeholder="Password"
        />

        <br /><br />

        <button
          style={{
            width: "100%"
          }}
          onClick={onLogin}
        >
          Login
        </button>

      </div>

    </div>

  );

}

export default Login;