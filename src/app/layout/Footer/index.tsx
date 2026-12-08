
import { Link } from "react-router-dom";

import "./footer.css";

export function Footer() {
    return (
        <footer className="app-footer">
            <div className="footer-copyright">
                © {new Date().getFullYear()} Customer Intelligence Platform.
                All rights reserved.
            </div>

            <nav className="footer-links" aria-label="Footer navigation">
                <Link to="/privacy-policy">
                    Privacy Policy
                </Link>

                <span className="footer-separator" />

                <Link to="/terms-of-use">
                    Terms of Use
                </Link>

                <span className="footer-separator" />

                <Link to="/help-support">
                    Help &amp; Support
                </Link>

                <div className="footer-version">
                    v1.0.0
                </div>
            </nav>
        </footer>
    );
}
