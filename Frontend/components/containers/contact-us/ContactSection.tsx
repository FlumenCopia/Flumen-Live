import Image from "next/image";
import Link from "next/link";
import thumb from "@/public/images/contact/contact-img-thumb.jpg";
import mail from "@/public/images/contact/mail-icon.png";
import phone from "@/public/images/contact/phone-icon.png";
import location from "@/public/images/contact/location-icon.png";

const ContactSection = () => {
  return (
    <div className=" mt-5 m-contact fade-wrapper">
      
      <div className="container">
        <div className="row gaper section pt-0">
          <div className="col-12 col-sm-6 col-lg-4">
            <div className="m-contact__single fade-top">
              <div className="thumb">
                <Image src={mail} alt="Image" priority />
              </div>
              <div className="content">
                <h3>Email</h3>
                <p>
                  <a href="mailto:info@flumenx.com">
                   info@flumenx.com
                  </a>
                </p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-4">
            <div className="m-contact__single fade-top">
              <div className="thumb">
                <Image src={phone} alt="Image" priority />
              </div>
              <div className="content">
                <h3>Phone</h3>
                <p>
                  <a href="tel:+916282721984">+91 88486 08726</a>
                </p>
                <p>
                  <a href="tel:+918907634900">+91 89076 34900</a>
                </p>
              </div>
            </div>
          </div>
          <div className="col-12 col-sm-6 col-lg-4">
            <div className="m-contact__single fade-top">
              <div className="thumb">
                <Image src={location} alt="Image" priority />
              </div>
              <div className="content">
                <h3>Location</h3>
                <p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=8.50859,77.00325"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    V builders, Kundamankadavu Vattiyoorkavu Rd, near
                    Kundamonkadavu Bridge, Kundamonbhagam, Thiruvananthapuram,
                    Peyad, Keralam 695573
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-5">
          <iframe
            src="https://maps.google.com/maps?q=8.50859,77.00325&z=16&output=embed"
            width="100%"
            height="500"
            style={{
              border: 0,
              width: "100%",
              height: "clamp(380px, 45vw, 520px)",
              display: "block",
              borderRadius: "10px",
            }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="FlumenX Location - near Kundamonkadavu Bridge, Peyad, Thiruvananthapuram"
          ></iframe>
        </div>

        <div className="row gaper align-items-center section">
          <div className="col-12 col-lg-6 col-xl-6">
            <div className="m-contact__form" >
              <h3 className="title-animation fw-7 text-black mt-12">
                 IF YOU HAVE ANY QUERIES, MESSAGE US NOW
              </h3>
              <form action="#" method="post">
                <div className="input-single">
                  <input
                    type="text"
                    name="c-name"
                    id="cName"
                    placeholder="Your Name"
                    required
                  />
                </div>
                <div className="input-single">
                  <input
                    type="email"
                    name="c-Email"
                    id="cEmail"
                    placeholder="Your Email"
                    required
                  />
                </div>
                <div className="input-single">
                  <input
                    type="text"
                    name="c-number"
                    id="cnumber"
                    placeholder="Phone Number"
                    required
                  />
                </div>
                <div className="input-single">
                  <textarea
                    name="c-message"
                    id="cMessage"
                    cols={30}
                    rows={10}
                    placeholder="Type A Message"
                  ></textarea>
                </div>
                <div className="section__content-cta text-center">
                  <button type="submit" className="btn btn--primary">
                    Submit Now
                  </button>
                </div>
              </form>
            </div>
          </div>
          <div className="col-12 col-lg-6 col-xl-5 offset-xl-1">
            <div className="m-contact__thumb reveal-img ">
              <Image src={thumb} alt="Image" priority />
            </div>
          </div>
        </div>
      </div>
     
    </div>
  );
};

export default ContactSection;
