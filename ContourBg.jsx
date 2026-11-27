import "./ContourBg.css";

const LINES = 16;

// Topographic contour maari alai alaiyaana lines generate pannum
function buildPath(i) {
    const y = 20 + i * 36;
    const amp = 16 + (i % 5) * 7;
    const dir = i % 2 === 0 ? -1 : 1;
    let d = `M -100 ${y} Q 0 ${y + dir * amp} 100 ${y}`;
    for (let x = 300; x <= 1700; x += 200) {
        d += ` T ${x} ${y}`;
    }
    return d;
}

const paths = Array.from({ length: LINES }, (_, i) => buildPath(i));

function ContourBg() {
    return (
        <div className="contour" aria-hidden="true">
            <svg
                className="contour-svg"
                viewBox="0 0 1600 600"
                preserveAspectRatio="xMidYMid slice"
            >
                {paths.map((d, i) => (
                    <path key={i} d={d} style={{ animationDelay: `${-i * 2}s` }} />
                ))}
            </svg>
        </div>
    );
}

export default ContourBg;