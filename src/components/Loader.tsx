/** @format */

import { Box } from "@mui/material";
import Lottie from "lottie-react";
import loaderAnimation from "../assets/custom.json";

interface LoaderProps {
  size?: number;
}

const Loader = ({ size = 120 }: LoaderProps) => {
  return (
    <Box
      className="w-screen h-screen "
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Lottie
        animationData={loaderAnimation}
        loop
        style={{ width: size, height: size }}
      />
    </Box>
  );
};

export default Loader;
