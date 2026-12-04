/**
 * Общие SVG-формы для фоторамок (clip-path, objectBoundingBox 0…1).
 * Подключаются один раз на странице; используются через классы .frame-* в globals.css.
 * Края форм мягкие и неглубокие — лица у краёв кадра не срезаются.
 */
export function ShapeDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute" style={{ position: "absolute" }}>
      <defs>
        {/* Облако: пушистый верх, мягкие бока */}
        <clipPath id="clip-cloud" clipPathUnits="objectBoundingBox">
          <path d="M.08 .2C.08 .1 .17 .05 .25 .08C.3 .02 .4 0 .47 .05C.53 0 .64 0 .7 .06C.78 .02 .9 .06 .92 .16C.99 .2 1 .3 .98 .4C1 .5 1 .62 .98 .72C1 .84 .96 .96 .84 .98C.7 1 .3 1 .16 .98C.04 .96 0 .86 .02 .74C0 .62 0 .5 .02 .4C0 .3 .02 .22 .08 .2z" />
        </clipPath>
        {/* Капля: мягкий «носик» сверху справа */}
        <clipPath id="clip-drop" clipPathUnits="objectBoundingBox">
          <path d="M.94 .03C.99 .2 1 .45 1 .62C1 .86 .8 1 .5 1C.2 1 0 .86 0 .6C0 .3 .2 .08 .5 .04C.66 .02 .82 .03 .94 .03z" />
        </clipPath>
        {/* Волнистая рамка-«марка» */}
        <clipPath id="clip-wave" clipPathUnits="objectBoundingBox">
          <path d="M.06 .03C.15 .0 .25 .04 .35 .02S.55 .0 .65 .02S.85 .04 .94 .02C.99 .06 .97 .15 .99 .25S.97 .45 .99 .55S1 .75 .98 .85S.99 .97 .94 .98C.85 1 .75 .96 .65 .98S.45 1 .35 .98S.15 .96 .06 .98C.01 .95 .03 .85 .01 .75S.03 .55 .01 .45S0 .25 .02 .15S.01 .05 .06 .03z" />
        </clipPath>
        {/* Арка-окошко с волнистым низом */}
        <clipPath id="clip-arch" clipPathUnits="objectBoundingBox">
          <path d="M0 .4C0 .16 .22 0 .5 0S1 .16 1 .4V.94C.92 1 .84 .96 .75 .98S.58 1 .5 .97S.33 .96 .25 .99S.08 1 0 .95z" />
        </clipPath>
        {/* Асимметричная «клякса» */}
        <clipPath id="clip-blob" clipPathUnits="objectBoundingBox">
          <path d="M.5 .01C.68 0 .86 .04 .95 .16C1 .28 .98 .42 .99 .56C1 .72 .98 .88 .86 .96C.72 1.01 .58 .98 .44 .99C.28 1 .12 .99 .04 .88C-.01 .74 .02 .6 .01 .46C0 .3 .02 .14 .14 .06C.24 .01 .38 .02 .5 .01z" />
        </clipPath>
        {/* Карта: мягкие волнистые края */}
        <clipPath id="clip-map" clipPathUnits="objectBoundingBox">
          <path d="M.08 .04C.25 -.01 .4 .05 .55 .02C.7 0 .85 -.01 .95 .06C1.01 .2 .97 .35 .99 .5C1 .66 1 .82 .95 .94C.82 1.01 .66 .96 .5 .98C.34 1 .18 1.01 .06 .95C-.01 .82 .03 .66 .01 .5C0 .34 -.01 .16 .08 .04z" />
        </clipPath>
      </defs>
    </svg>
  );
}
