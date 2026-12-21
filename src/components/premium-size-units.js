export default function PremiumSizeUnits(props) {
    const { activeUnit, units, onChangeSizeUnit = (unit) => {} } = props;
    let sizeUnits = ["px", "em", "%"];
    if (undefined !== units) {
        sizeUnits = units;
    }
    return (
        <ul className="premium-slider-units">
            {sizeUnits.length > 1 ? (
                sizeUnits.map((unit, index) => (
                    <li
                        key={index}
                        className={
                            "single-unit " + (unit === activeUnit && "active")
                        }
                        onClick={() => onChangeSizeUnit(unit)}
                    >
                        <span className={`unit-text`}> {unit}</span>
                    </li>
                ))
            ) : (
                <li className={"single-unit active"}>
                    <span className={`unit-text`}> {sizeUnits?.[0] || ""}</span>
                </li>
            )}
        </ul>
    );
}
