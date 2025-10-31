import { formatTime } from "../config/formatTime";

type MailItemProps = {
  id: string;
  from: string;
  subject: string;
  preview: string;
  time: string;
  onClick: (id: string) => void;
  isActive?: boolean;
};

export function MailItem({
  id,
  from,
  subject,
  preview,
  time,
  onClick,
  isActive,
}: MailItemProps) {
  return (
    <div
      onClick={() => onClick(id)}
      style={{
        margin: '0 12px 10px',
        padding: "14px 18px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        border: "1px solid var(--color-border)",
        borderRadius: "10px",
        background: isActive
          ? "linear-gradient(90deg, #ffeac2, #fff5e0)"
          : "#fff",
        cursor: "pointer",
        transition: "all var(--transition)",
        boxShadow: isActive ? "inset 4px 0 0 var(--color-primary-light)" : "none",
      }}
      onMouseOver={(e) =>
        (e.currentTarget.style.background = "#fff2dc")
      }
      onMouseOut={(e) =>
        (e.currentTarget.style.background = isActive
          ? "linear-gradient(90deg, #ffeac2, #fff5e0)"
          : "#fff")
      }
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          overflow: "hidden",
        }}
      >
        <h4
          style={{
            fontWeight: 600,
            fontSize: "1rem",
            color: "var(--color-primary)",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
            overflow: "hidden",
          }}
        >
          {from}
        </h4>
        <p
          style={{
            fontWeight: 500,
            fontSize: "0.95rem",
            color: "var(--color-primary-light)",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
            overflow: "hidden",
          }}
        >
          {subject}
        </p>
        <p
          style={{
            fontSize: "0.9rem",
            color: "#8d7a68",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
            overflow: "hidden",
          }}
        >
          {preview}
        </p>
      </div>
      <span
        style={{
          fontSize: "0.85rem",
          color: "#a47a3a",
          flexShrink: 0,
        }}
      >
        {formatTime(time)}
      </span>
    </div>
  );
}
