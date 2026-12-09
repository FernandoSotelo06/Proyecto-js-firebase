/* eslint-disable react/prop-types */
const StatusBanner = ({ type, message }) => {
  if (!message) return null;

  const isError = type === "error";

  return (
    <p
      role={isError ? "alert" : "status"}
      aria-live="polite"
      className={`status-banner ${
        isError ? "status-banner--error" : "status-banner--success"
      }`}
    >
      {message}
    </p>
  );
};

export default StatusBanner;
