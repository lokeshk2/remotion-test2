import type { FC } from "react";
import "./index.css";
import { Composition } from "remotion";
import { Gemma4Tech } from "./Gemma4Tech";

const FPS = 30;
const DURATION_SECONDS = 32;

export const RemotionRoot: FC = () => {
  return (
    <>
      <Composition
        id="Gemma4Tech"
        component={Gemma4Tech}
        durationInFrames={FPS * DURATION_SECONDS}
        fps={FPS}
        width={1920}
        height={1080}
        defaultProps={{}}
      />
    </>
  );
};
