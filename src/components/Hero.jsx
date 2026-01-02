import "./Hero.css";
import "bootstrap/dist/css/bootstrap.min.css";
// Importing local assets
import video2 from "../assets/video2.mp4";
import video1 from "../assets/video1.mp4";
import img1 from "../assets/img1.jpg";

const Hero = () => {
  return (
    <div className="container-fluid my-4">
      <div className="row g-4">

        {/* Card 1 - video2 */}
        <div className="col-md-4">
          <div className="hero-card video-card">
            <video
              className="hero-media"
              src={video2}
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>

        {/* Card 2 - video1 */}
        <div className="col-md-4">
          <div className="hero-card video-card" id="intro-target-card">
            <video
              className="hero-media delay-animation"
              src={video1}
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>

        {/* Card 3 - Static Image */}
        <div className="col-md-4">
          <div className="hero-card static-card">
            <img
              src={img1}
              alt="BMW Car"
              className="hero-media"
            />
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;
