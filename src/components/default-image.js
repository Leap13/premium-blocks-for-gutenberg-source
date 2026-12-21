const placeHolder = PremiumBlocksSettings.defaultAuthImg;

export default function DefaultImage(props) {
    return (
        <img
            src={placeHolder}
            className={props.className}
            alt="default"
            width={350}
            height={350}
        />
    );
}
