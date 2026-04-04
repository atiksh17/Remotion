import React from "react";
import { Classic } from "./components/cards/Classic";

export const TestScene: React.FC = () => {
  return (
    <div style={styles.container}>
      <Classic
        title="SERBIA"
        value="823K"
        subtitle="IMMIGRANTS"
        image="/images/bg.jpg"
        rank={63}
        country="Serbia"
      />
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    width: "100%",
    height: "100%",
    display: "flex",
    gap: 20,
    padding: 40,
    boxSizing: "border-box",
    background: "#000",
    alignItems: "stretch",
  },
};