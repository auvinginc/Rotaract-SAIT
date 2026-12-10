import { useId } from "react";
import styles from "./about.module.css";

const brushes = {
  archiveInk: {
    viewBox: "0 0 400 260",
    motion: "M79 12 C31 20 8 62 22 101 C44 156 123 120 182 132 C234 142 245 165 229 205 C213 243 260 253 305 225 C333 207 345 185 376 183",
    body: "M79 12 C47 23 28 50 28 78 C28 106 42 124 76 128 C112 132 144 119 183 126 C229 133 253 164 236 205 C222 237 254 244 294 224 C325 209 347 181 376 183 C352 191 338 214 308 232 C263 260 210 255 217 217 C220 198 236 174 221 157 C206 139 169 137 137 141 C92 146 48 154 24 119 C-3 81 12 24 79 12 Z",
    edge: "M67 16 C35 34 20 66 26 94 C36 136 74 135 115 132 C81 144 42 151 23 117 C1 78 15 37 67 16 Z M230 190 C214 226 221 244 255 244 C288 246 320 222 343 200 C327 223 294 247 269 251 C223 260 205 235 230 190 Z",
    glint: "M36 106 C62 144 121 126 163 131 C134 133 94 144 60 136 C48 133 39 120 36 106 Z M239 240 Q272 250 305 225 Q273 255 239 240 Z",
    nib: 34,
  },
  fellowshipInk: {
    viewBox: "0 0 400 250",
    motion: "M9 177 C40 222 117 224 186 212 C242 200 235 166 281 156 C327 146 361 173 395 135",
    body: "M9 177 C56 221 117 218 170 207 C228 196 229 159 271 148 C320 135 368 167 395 135 C372 178 324 153 284 165 C243 178 247 208 187 220 C115 235 51 224 9 177 Z",
    edge: "M19 189 C65 224 125 224 184 214 C241 204 241 169 282 159 C319 150 344 166 370 155 C337 176 315 159 287 169 C250 180 244 212 190 225 C130 240 61 225 19 189 Z",
    glint: "M64 214 C118 226 174 214 207 200 C177 220 116 230 64 214 Z M285 151 C319 141 352 161 376 151 C351 168 321 145 285 151 Z",
    nib: 41,
  },
  rotaryInk: {
    viewBox: "0 0 230 100",
    motion: "M5 55 C68 25 139 10 185 29 C211 40 218 61 215 89",
    body: "M5 55 C55 27 138 1 186 22 C219 36 223 62 215 89 C215 60 203 39 178 34 C139 25 92 30 5 55 Z",
    edge: "M24 49 C81 28 144 9 185 24 C209 34 222 53 215 79 C214 55 204 37 180 30 C148 18 78 32 24 49 Z",
    glint: "M51 43 C95 24 139 20 170 23 Q124 23 51 43 Z",
    nib: 32,
  },
  chapterInk: {
    viewBox: "0 0 60 12",
    motion: "M2 9 C19 5 39 2 58 5",
    body: "M1 10 C16 4 42 0 59 5 C46 4 21 7 1 10 Z",
    edge: "M4 10 C18 7 44 3 54 5 C33 5 18 10 4 10 Z",
    glint: "M15 7 Q36 3 50 4 Q34 4 15 7 Z",
    nib: 15,
  },
  closingInk: {
    viewBox: "0 0 260 50",
    motion: "M5 14 C59 43 120 45 159 25 C200 4 212 4 255 17",
    body: "M5 14 C49 34 112 41 153 23 C189 6 220 -1 255 17 C221 9 201 11 161 31 C112 55 57 44 5 14 Z",
    edge: "M21 23 C78 46 126 43 159 27 C201 6 216 6 243 13 C208 10 195 17 164 33 C119 52 68 45 21 23 Z",
    glint: "M45 31 C86 43 119 42 150 31 C121 47 85 45 45 31 Z",
    nib: 24,
  },
};

export function StoryInk({ variant }: { variant: keyof typeof brushes }) {
  const id = useId();
  const { viewBox, motion, body, edge, glint, nib } = brushes[variant];

  return (
    <svg
      className={`${styles.storyInk} ${styles[variant]}`}
      data-story-brush
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-wash`} x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" className={styles.brushPale} stopOpacity=".48" />
          <stop offset="35%" className={styles.brushBody} stopOpacity=".74" />
          <stop offset="73%" className={styles.brushShade} stopOpacity=".68" />
          <stop offset="100%" className={styles.brushPale} stopOpacity=".24" />
        </linearGradient>
        <pattern id={`${id}-bristles`} width="29" height="11" patternUnits="userSpaceOnUse">
          <path className={styles.brushGrain} d="M1 2l8-.5 M17 8l10-.7 M11 5l3-.4" />
        </pattern>
        <mask id={`${id}-reveal`} x="-25%" y="-35%" width="150%" height="170%">
          <path
            className={styles.brushReveal}
            d={motion}
            pathLength="1"
            fill="none"
            stroke="white"
            strokeWidth={nib}
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <g mask={`url(#${id}-reveal)`}>
        <path d={body} fill={`url(#${id}-wash)`} />
        <path className={styles.brushEdge} d={edge} />
        <path className={styles.brushGlint} d={glint} />
        <path d={body} fill={`url(#${id}-bristles)`} />
      </g>
    </svg>
  );
}
