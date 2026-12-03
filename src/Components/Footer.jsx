import React from "react";
import FooterColumn from "./FooterColumn";
import "../css/footer.css";

function Footer() {
  return (
    <div className="footer-container">
      <div className="footer-navigation">
        <FooterColumn
          title="Shop"
          links={[
            "Dresses",
            "Jackets",
            "Shoes & Bags",
            "Gift Cards",
            "Sales & Offers",
          ]}
        />
        <FooterColumn
          title="Information"
          links={[
            "About",
            "Terms and Conditions",
            "Privacy Policy",
            "Delivery and Return",
          ]}
        />
        <FooterColumn
          title="Customer Support"
          links={["Contact", "Help", "FAQ"]}
        />
      </div>
      <div className="footer-design">
        <p className="design-by">
          Designed and developed by: <strong>ITAcademy</strong>
        </p>
        <div className="social-icons">
          <a className="social-icon" href="#">
            <img alt="facebook" src="/images/facebook.png"></img>
          </a>
          <a className="social-icon" href="#">
            <img alt="instagram" src="/images/instagram.png"></img>
          </a>
          <a className="social-icon" href="#">
            <img alt="Tik-tok" src="/images/tik-tok.png"></img>
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;
