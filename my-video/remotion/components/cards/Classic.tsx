import React from "react";
import { getFlag } from "../../utils/flag";

type Props = {
  title: string;
  value: string;
  subtitle: string;
  image: string;
  rank: number;
  country: string;
};

export const Classic: React.FC<Props> = ({
  title,
  value,
  subtitle,
  image,
  rank,
  country,
}) => {
  const flag = getFlag(country);

  return (
    <div style={styles.container}>
      
      {/* Image Section */}
      <div style={styles.imageWrapper}>
        <img src={image} style={styles.image} />

        <div style={styles.rank}>
          {rank}
        </div>
      </div>

      {/* Title */}
      <div style={styles.titleBar}>
        {title}
      </div>

      {/* Value */}
      <div style={styles.valueSection}>
        <div style={styles.value}>{value}</div>
        <div style={styles.subtitle}>{subtitle}</div>
      </div>

      {/* Footer */}
      <div style={{ height: 200}}>
        <img
          src={flag}
          style={{
            width: 300,
            height: 200,
            background: "white",
          }}
        />
      </div>

    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: 640,
    height: 1080,
    display: "flex",
    flexDirection: "column",
    background: "#ffffff",
    fontFamily: "Geist, sans-serif",
    overflow: "hidden",
  },

  imageWrapper: {
    height: "45%",
    position: "relative",
  },

  image: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  rank: {
    position: "absolute",
    bottom: 0,
    left: 0,
    background: "#d9d9d9",
    padding: "8px 16px",
    fontSize: 40,
    fontWeight: 800,
  },

  titleBar: {
    height: "10%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 48,
    fontWeight: 800,
    background: "#515151",
    color: "#fff",
  },

  valueSection: {
    flex: 1,
    background: "#9c9c9c",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  value: {
    fontSize: 120,
    fontWeight: 900,
    color: "#fff",
  },

  subtitle: {
    fontSize: 48,
    fontWeight: 300,
    color: "#fff",
  },

  footer: {
    height: "20%",
    background: "#ffffff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  flag: {
    height: 200,
    aspectRatio: "4 / 3",
    objectFit: "contain",
    borderRadius: 20,
    boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
    backgroundColor: "#fff",
    padding: 4,
  },
};