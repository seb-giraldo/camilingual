import * as React from "react";

interface EmailTemplateProps {
  name: string;
  email: string;
  phone?: string;
  language: string;
  program: string;
  level?: string;
  message: string;
}

export function EmailTemplate({
  name,
  email,
  phone,
  language,
  program,
  level,
  message,
}: EmailTemplateProps) {
  return (
    <div style={{ fontFamily: "Arial, sans-serif", color: "#333", maxWidth: "600px" }}>
      <div style={{ backgroundColor: "#f9f7f1", padding: "24px", borderRadius: "8px", marginBottom: "24px" }}>
        <h1 style={{ margin: "0 0 8px 0", color: "#2d2d2d", fontSize: "24px" }}>
          New CamiLingual Inquiry
        </h1>
        <p style={{ margin: "0", color: "#666", fontSize: "14px" }}>
          from <strong>{name}</strong> • {new Date().toLocaleDateString()}
        </p>
      </div>

      <div style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "16px", fontWeight: "bold", color: "#2d2d2d", marginBottom: "12px", marginTop: "0" }}>
          Contact Information
        </h2>
        <div style={{ backgroundColor: "#fff", border: "1px solid #e0dcd4", borderRadius: "6px", padding: "16px" }}>
          <p style={{ margin: "0 0 10px 0" }}>
            <strong>Name:</strong> {name}
          </p>
          <p style={{ margin: "0 0 10px 0" }}>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${email}`} style={{ color: "#7a5d4f", textDecoration: "none" }}>
              {email}
            </a>
          </p>
          {phone && (
            <p style={{ margin: "0" }}>
              <strong>Phone/WhatsApp:</strong> {phone}
            </p>
          )}
        </div>
      </div>

      <div style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "16px", fontWeight: "bold", color: "#2d2d2d", marginBottom: "12px", marginTop: "0" }}>
          Program Details
        </h2>
        <div style={{ backgroundColor: "#fff", border: "1px solid #e0dcd4", borderRadius: "6px", padding: "16px" }}>
          <p style={{ margin: "0 0 10px 0" }}>
            <strong>Target Language:</strong> {language}
          </p>
          <p style={{ margin: "0 0 10px 0" }}>
            <strong>Program:</strong> {program}
          </p>
          {level && (
            <p style={{ margin: "0" }}>
              <strong>Current Level:</strong> {level}
            </p>
          )}
        </div>
      </div>

      <div style={{ marginBottom: "24px" }}>
        <h2 style={{ fontSize: "16px", fontWeight: "bold", color: "#2d2d2d", marginBottom: "12px", marginTop: "0" }}>
          Message
        </h2>
        <div
          style={{
            backgroundColor: "#fafaf8",
            border: "1px solid #e0dcd4",
            borderRadius: "6px",
            padding: "16px",
            whiteSpace: "pre-wrap",
            wordWrap: "break-word",
          }}
        >
          {message}
        </div>
      </div>

      <div style={{ borderTop: "1px solid #e0dcd4", paddingTop: "16px", fontSize: "12px", color: "#999" }}>
        <p style={{ margin: "0" }}>
          This inquiry came from your CamiLingual contact form at{" "}
          <a href="https://camilingual.com" style={{ color: "#7a5d4f", textDecoration: "none" }}>
            camilingual.com
          </a>
        </p>
      </div>
    </div>
  );
}
