/* eslint-disable @typescript-eslint/no-explicit-any */
// react-bits components are plain JS; re-export them untyped so props stay flexible.
import G from "./GooeyNav.jsx";
import F from "./FlexCarousel.jsx";
import D from "./Folder.jsx";
export const GooeyNav = G as any;
export const FlexCarousel = F as any;
export const Folder = D as any;
