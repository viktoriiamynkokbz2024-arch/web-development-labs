import { useEffect, useState } from "react";

function Footer() {
  const [systemInfo, setSystemInfo] = useState({});

  useEffect(() => {
    const info = {
      platform: navigator.platform,
      userAgent: navigator.userAgent,
    };

    localStorage.setItem("systemInfo", JSON.stringify(info));

    const saved = JSON.parse(localStorage.getItem("systemInfo"));
    setSystemInfo(saved);
  }, []);

  return (
    <footer className="bg-white mt-6 p-4 rounded-xl shadow-md">
      <h3 className="font-bold mb-2">Системна інформація</h3>

      <p>
        <strong>Платформа:</strong> {systemInfo.platform}
      </p>

      <p>
        <strong>Браузер:</strong> {systemInfo.userAgent}
      </p>
    </footer>
  );
}

export default Footer;