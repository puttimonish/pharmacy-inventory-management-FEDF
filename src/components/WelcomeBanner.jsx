function WelcomeBanner() {

  const today =
    new Date();

  const currentDate =
    today.toLocaleDateString(
      "en-IN",
      {
        day: "numeric",
        month: "long",
        year: "numeric"
      }
    );

  return (

    <div
      style={{

        background:
        "linear-gradient(135deg,#22c55e,#16a34a,#15803d)",

        padding:"30px",

        borderRadius:"20px",

        marginBottom:"25px",

        boxShadow:
        "0 10px 30px rgba(34,197,94,0.35)",

        color:"white",

        position:"relative",

        overflow:"hidden"

      }}
    >

      <div
        style={{
          position:"absolute",
          right:"-30px",
          top:"-30px",
          fontSize:"120px",
          opacity:"0.15"
        }}
      >
        💊
      </div>

      <h1
        style={{
          textAlign:"left",
          margin:"0"
        }}
      >
        Welcome Back, Admin 👋
      </h1>

      <p
        style={{
          fontSize:"18px",
          marginTop:"10px"
        }}
      >
        Pharmacy Inventory Management System
      </p>

      <p
        style={{
          opacity:"0.9"
        }}
      >
        Monitor stock levels,
        manage medicines,
        and track inventory
        efficiently.
      </p>

      <div
        style={{
          display:"flex",
          gap:"20px",
          marginTop:"20px",
          flexWrap:"wrap"
        }}
      >

        <div
          style={{
            background:
            "rgba(255,255,255,0.15)",
            padding:"12px 18px",
            borderRadius:"12px"
          }}
        >
          📅 {currentDate}
        </div>

        <div
          style={{
            background:
            "rgba(255,255,255,0.15)",
            padding:"12px 18px",
            borderRadius:"12px"
          }}
        >
          💊 Medicine Tracker
        </div>

        <div
          style={{
            background:
            "rgba(255,255,255,0.15)",
            padding:"12px 18px",
            borderRadius:"12px"
          }}
        >
          📦 Inventory Manager
        </div>

      </div>

    </div>

  );

}

export default WelcomeBanner;