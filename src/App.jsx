import background from "./assets/background.png";
import search from "./assets/search.png";
import arrow from "./assets/arrow.png";
import cart from "./assets/cart.png";
import notification from "./assets/notification.png";
import chair1 from "./assets/chair1.png";
import chair2 from "./assets/chair2.png";
import chair3 from "./assets/chair3.png";
import chair4 from "./assets/chair4.png";
import leftArrow from "./assets/left-arrow.png";
import rightArrow from "./assets/right-arrow.png";
import plus from "./assets/plus.png";
import stars from "./assets/stars.png";
import experience from "./assets/experience.png";
import experienceBg1 from "./assets/experience-bg1.png";
import experienceBg2 from "./assets/experience-bg2.png";
import materials1 from "./assets/materials1.png";
import materials2 from "./assets/materials2.png";
import materials3 from "./assets/materials3.png";
import materialsBg from "./assets/materials-bg.png";
import testimonial1 from "./assets/testimonial1.png";
import testimonial2 from "./assets/testimonial2.png";
import testimonial3 from "./assets/testimonial3.png";

function App() {
  return (
    <div>
      <div
        className="hero"
        style={{ backgroundImage: `url(${background})` }}
      >
        <header className="navbar">
          <div className="logo">Panto</div>

          <nav className="nav-menu">
            <a href="#">
              Furniture
              <i className="fa-solid fa-angle-down"></i>
            </a>

            <a href="#">Shop</a>
            <a href="#">About Us</a>
            <a href="#">Contact</a>
          </nav>

          <div className="cart">
            <img className="cart-icon" src={cart} alt="Cart" />
            <img
              className="cart-notification"
              src={notification}
              alt="0"
            />
          </div>
        </header>

        <main className="hero-content">
          <h1>
            Make Your Interior More
            <br />
            Minimalistic & Modern
          </h1>

          <p>
            Turn your room with panto into a lot more minimalist
            <br />
            and modern with ease and speed
          </p>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search furniture"
            />
            <button>
              <img src={search} alt="Search" />
            </button>
          </div>
        </main>

      </div>

      <section className="why-section">

        <div className="why-title">
          <h2>
            Why
            <br />
            Choosing Us
          </h2>
        </div>

        <div className="why-card">
          <h3>Luxury facilities</h3>

          <p>
            The advantage of hiring a workspace
            <br />
            with us is that gives you comfortable
            <br />
            service and all-around facilities.
          </p>

          <a href="#">
            More Info
            <img src={arrow} alt="" />
          </a>
        </div>

        <div className="why-card">
          <h3>Affordable Price</h3>

          <p>
            You can get a workspace of the highest
            <br />
            quality at an affordable price and still
            <br />
            enjoy the facilities that are oly here.
          </p>

          <a href="#">
            More Info
            <img src={arrow} alt="" />
          </a>
        </div>

        <div className="why-card">
          <h3>Many Choices</h3>

          <p>
            We provide many unique work space
            <br />
            choices so that you can choose the
            <br />
            workspace to your liking.
          </p>

          <a href="#">
            More Info
            <img src={arrow} alt="" />
          </a>
        </div>

      </section>

      <section className="products-section">

        <h2>Best Selling Product</h2>

        <div className="categories">
          <button className="active">Chair</button>
          <button>Beds</button>
          <button>Sofa</button>
          <button>Lamp</button>
        </div>

        <div className="products-wrapper">

          <button className="slider-arrow left-arrow">
            <img src={leftArrow} alt="Previous" />
          </button>

          <div className="product-card">

            <div className="product-image">
              <img src={chair1} alt="Sakarias Armchair" />
            </div>

            <div className="product-info">
              <span className="product-category">Chair</span>

              <h3>Sakarias Armchair</h3>

              <img
                className="stars"
                src={stars}
                alt="5 stars"
              />

              <div className="product-bottom">
                <span className="price">$ 392</span>

                <img
                  className="plus-icon"
                  src={plus}
                  alt="Add"
                />
              </div>
            </div>

          </div>

          <div className="product-card">

            <div className="product-image">
              <img src={chair2} alt="Balsam Chair" />
            </div>

            <div className="product-info">
              <span className="product-category">Chair</span>

              <h3>Balsam Chair</h3>

              <img
                className="stars"
                src={stars}
                alt="5 stars"
              />

              <div className="product-bottom">
                <span className="price">$ 299</span>

                <img
                  className="plus-icon"
                  src={plus}
                  alt="Add"
                />
              </div>
            </div>

          </div>

          <div className="product-card">

            <div className="product-image">
              <img src={chair3} alt="Anjay Chair" />
            </div>

            <div className="product-info">
              <span className="product-category">Chair</span>

              <h3>Anjay Chair</h3>

              <img
                className="stars"
                src={stars}
                alt="5 stars"
              />

              <div className="product-bottom">
                <span className="price">$ 519</span>

                <img
                  className="plus-icon"
                  src={plus}
                  alt="Add"
                />
              </div>
            </div>

          </div>

          <div className="product-card">

            <div className="product-image">
              <img src={chair4} alt="Nyantuy Chair" />
            </div>

            <div className="product-info">
              <span className="product-category">Chair</span>

              <h3>Nyantuy Chair</h3>

              <img
                className="stars"
                src={stars}
                alt="5 stars"
              />

              <div className="product-bottom">
                <span className="price">$ 921</span>

                <img
                  className="plus-icon"
                  src={plus}
                  alt="Add"
                />
              </div>
            </div>

          </div>


        </div>

        <a href="#" className="view-all">
          View All
          <img src={arrow} alt="" />
        </a>

      </section>

      <section className="experience-section">

        <div className="experience-images">

          <img
            className="experience-bg1"
            src={experienceBg1}
            alt=""
          />

          <img
            className="experience-bg2"
            src={experienceBg2}
            alt=""
          />

          <img
            className="experience-main"
            src={experience}
            alt="Experience"
          />

        </div>

        <div className="experience-content">

          <span className="experience-label">
            EXPERIENCES
          </span>

          <h2>
            We Provide You The
            <br />
            Best Experience
          </h2>

          <p>
            You don’t have to worry about the result because all of these <br />
            interiors are made by people who are professionals in their fields <br />
            with an elegant and luxurious style and with premium quality <br />
            materials
          </p>

          <a href="#">
            More Info
            <img src={arrow} />
          </a>

        </div>

      </section>
      <section className="materials-section">
        <div className="materials-content">
          <span className="materials-label">
            MATERIALS
          </span>

          <h2>
            Very Serious
            <br />
            Materials For Making
            <br />
            Furniture
          </h2>

          <p>
            Because panto was very serious about designing furniture for our
            environment, using a very expensive and famous capital but at a
            relatively low price
          </p>

          <a href="#">
            More Info
            <img src={arrow} alt="" />
          </a>
        </div>
        <div className="materials-images">
          <img
            src={materials1}
            alt="Furniture"
            className="materials-img-small-top"
          />
          <img
            src={materials2}
            alt="Furniture"
            className="materials-img-small-bottom"
          />

          <img
            src={materialsBg}
            alt=""
            className="materials-bg"
          />
          <img
            src={materials3}
            alt="Furniture"
            className="materials-img-main"
          />

        </div>

      </section>
      <section className="testimonials-section">

        <span className="testimonials-label">TESTIMONIALS</span>
        <h2>Our Client Reviews</h2>

        <div className="testimonials-wrapper">
          <button className="slider-arrow left-arrow">
            <img src={leftArrow} alt="Previous" />
          </button>

          <div className="testimonial-card">
            <img src={testimonial1} alt="Bang Upin" />
          </div>

          <div className="testimonial-card">
            <img src={testimonial2} alt="Ibuk Sukijan" />
          </div>

          <div className="testimonial-card">
            <img src={testimonial3} alt="Mpok Ina" />
          </div>

          <button className="slider-arrow right-arrow">
            <img src={rightArrow} alt="Next" />
          </button>

        </div>

      </section>
      <footer className="footer">

        <div className="footer-top">

          <div className="footer-brand">
            <h3>Panto</h3>
            <p>
              The advantage of hiring a workspace with <br />
              us is that givees you comfortable service <br />
               and all-around facilities.
            </p>
          </div>

          <div className="footer-column">
            <h4>Services</h4>
            <a href="#">Email Marketing</a>
            <a href="#">Campaigns</a>
            <a href="#">Branding</a>
          </div>

          <div className="footer-column">
            <h4>Furniture</h4>
            <a href="#">Beds</a>
            <a href="#">Chair</a>
            <a href="#">All</a>
          </div>
          <div className="footer-column">
            <h4>Follow Us</h4>
            <a href="#">
              <i className="fa-brands fa-facebook-f"></i>
              Facebook
            </a>
            <a href="#">
              <i className="fa-brands fa-twitter"></i>
              Twitter
            </a>
            <a href="#">
              <i className="fa-brands fa-instagram"></i>
              Instagram
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright © 2021</span>
          <div className="footer-legal">
            <a href="#">Terms & Conditions</a>
            <a href="#">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;