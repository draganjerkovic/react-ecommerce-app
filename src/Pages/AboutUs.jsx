import React from "react";
import Button from "../Components/Button";
import TeamCard from "../Components/TeamCard";
import "../css/aboutUs.css";

function AboutUs() {
  const team = [
    {
      id: 1,
      name: "Emily Johnson",
      position: "Shief Executive Officer (CEO)",
      description:
        "Emily leads our team with vision and a passion for innovation. With over 10 years of expirience in the e-commerce industry, her mission is to ensure every customer has the best possible experience.",
      image: "images/team-emily-johnson.png",
    },

    {
      id: 2,
      name: "Sarah Smith",
      position: "Head of Product Development",
      description:
        "Sarah oversees product development and selection. Her experties in market trends and product quality ensure that our offerings meet the highest standards.",
      image: "images/team-sarah-smith.png",
    },
    {
      id: 3,
      name: "Michael Smith",
      position: "marketing & Community Manager",
      description:
        "Michael manages all amrketing campagins and community engagement. He ensures that every customer recives clear inforamtion and feels connected to our brand.",
      image: "images/team-michael-smith.png",
    },
  ];

  return (
    <>
      <section className="who-we-are">
        <div className="container bottom-line">
          <div className="image-warpper">
            <img src="images/about-team-main.jpg" className="team" />
          </div>
          <div className="about-us-content">
            <h1 className="main-title">So, who are we?</h1>
            <p className="description">
              Since our founding in 2015, our misssion has always been to bring
              quality and convenience to our customers. We belive in
              transparency, sustanbility, and delivreing value in every product
              we ofer <br />
              Over the years, we've grown from small local shop to a trusted
              e-commerce brand serving thousands of statisfied customers. Every
              product is carefully selected and tested to ensure it meets our
              high standards. <br />
              Our team is passiante abou innovation and constantly works on
              improving the shopping experinece, offering new products, and
              listening to out community's feedback. <br />
              We are commited to giving back to the community and supporting
              local initiatives, beacuse we belive a business should make a
              positive impact beyond its sales.
            </p>
            <div className="btn">
              <Button text="Get in Touch" path="/home" />
            </div>
          </div>
        </div>
      </section>
      <section className="team-section">
        <div className="team-container container">
          <h2 className="section-title">Meet the Team</h2>
          <div className="cart-team-container">
            {team.map((member) => {
              return <TeamCard key={member.id} member={member} />;
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutUs;
