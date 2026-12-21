import MainNav from "../tabs/NavMenu";
const { __ } = wp.i18n;

const Header = () => {
    return (
        <div className="pb-panel-header">
            <div className="logo">
                <img
                    src={
                        PremiumBlocksPanelData.logo_url +
                        "premium-blocks-logo-dark-scheme.png"
                    }
                />
            </div>
            <MainNav />
            <a
                href="https://premiumblocks.io/documentation/"
                className="docs pb-button secondary"
                target="_blank"
            >
                {__("Knowledge Base    ", "premium-blocks-for-gutenberg")}
            </a>
        </div>
    );
};

export default Header;
