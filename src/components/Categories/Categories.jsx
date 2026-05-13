import React from "react";
import "./Categories.css";

import {
  useNavigate,
} from "react-router-dom";

import chairImg from "../../assets/chair1.jpg";
import sofaImg from "../../assets/sofa-home.png";
import lightImg from "../../assets/table.jpg";

const Categories = () => {

  const navigate = useNavigate();

  return (

    <section className="categories">

      {/* TITLE */}

      <div className="cat-heading">

        <p>Browse Categories</p>

        <h2>
          Shop By <span>Categories</span>
        </h2>

      </div>

      <div className="cat-container">

        {/* CHAIRS */}

        <div
          className="cat-card large"
          onClick={() =>
            navigate("/collections?search=chair")
          }
        >

          <div className="cat-text">

            <span className="tag">
              1500+ Items
            </span>

            <h3>Chairs</h3>

            <ul>

              <li>Gaming Chair</li>

              <li>Lounge Chair</li>

              <li>Dining Chair</li>

              <li>Office Chair</li>

              <li>Bar Stool</li>

            </ul>

            <button>
              Explore →
            </button>

          </div>

          <img
            src={chairImg}
            alt="Chairs"
          />

        </div>

        {/* RIGHT SIDE */}

        <div className="cat-right">

          {/* SOFA */}

          <div
            className="cat-card"
            onClick={() =>
              navigate("/collections?search=sofa")
            }
          >

            <div className="cat-text">

              <span className="tag">
                750+ Items
              </span>

              <h3>Sofa</h3>

              <ul>

                <li>Sectional Sofa</li>

                <li>Armchair</li>

                <li>Curved Sofa</li>

              </ul>

              <button>
                Explore →
              </button>

            </div>

            <img
              src={sofaImg}
              alt="Sofa"
            />

          </div>

          {/* TABLES */}

          <div
            className="cat-card"
            onClick={() =>
              navigate("/collections?search=table")
            }
          >

            <div className="cat-text">

              <span className="tag">
                450+ Items
              </span>

              <h3>Tables</h3>

              <ul>

                <li>Dining Tables</li>

                <li>Coffee Tables</li>

                <li>Wood Tables</li>

              </ul>

              <button>
                Explore →
              </button>

            </div>

            <img
              src={lightImg}
              alt="Tables"
            />

          </div>

        </div>

      </div>

    </section>
  );
};

export default Categories;