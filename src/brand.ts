// One shared monogram for the interface and the printed archive label.
// The ligature lets the H's right stem double as the L's stem; heavy
// verticals against a lighter crossbar and foot give the pair an
// editorial weight contrast instead of two flat, separate letters.
const markStems = "M78 28V115M166 28V115";
const markBars = "M78 68H166M166 115H254";
const paths = `<path d="${markStems}" fill="none" stroke="currentColor" stroke-width="26"/><path d="${markBars}" fill="none" stroke="currentColor" stroke-width="13"/>`;
export const labelMarkSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 310 145" color="#171713">${paths}</svg>`;
export const logo = `<svg viewBox="0 0 310 185" aria-label="Haobin Luo" role="img">${paths}<text x="165" y="174" text-anchor="middle" font-family="MiSans,sans-serif" font-size="16" font-weight="700" letter-spacing="17">HAOBIN·LUO</text></svg>`;
// The same two contours, drawn in parallel for the opening's moving
// draw/erase ends; the light bar keeps half the animated stroke width.
export const bootMarkContours = [markStems, markBars];

// Optical spacing for this fixed wordmark, measured from the reference glyphs.
const analysisPositions = [2, 28, 55, 81, 103, 129, 154, 166];
export const brandHeading = `<h1>HAOBIN LUO</h1><div>SYNTHESIZE INFORMATION</div><p><span class="brand-analysis" role="img" aria-label="ANALYSIS">${[..."ANALYSIS"].map((letter, i) => `<span aria-hidden="true" style="left:${analysisPositions[i]}px">${letter}</span>`).join("")}</span> <b>OS</b></p>`;
