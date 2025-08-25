import React from "react";
import ronaldo from "../../assets/ronaldo.jpg";
import smybol from "../../assets/smybol.png";
import { ArrowLeft, ArrowRight } from "lucide-react";

import "./Testimonials.scss";
const Testimonials = () => {
  return (
    <section className="testimonial">
      <div className="container">
        <p className="sub-title-testimonial">Testimonials</p>
        <p className="title-testimonial">Word on the street</p>
        <div className="testimonial-wrapper">
          <div className="testimonial-left">
            <img src={ronaldo} alt="" />
          </div>
          <div className="testimonial-right">
            <img src={smybol} alt="" />
            <p className="right-text">
              Jade helped us build a software so intuitive that it didn't need a
              walkthrough. He solved complex problems with brilliant design.
            </p>

          
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
