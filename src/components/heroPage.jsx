import { useEffect, useState } from "react";
const HeroPage = () => {
const texts = [
  "YOUR FEET DESERVE THE BEST",
  "BEST SHOES COLLECTION",
  "NEW ARRIVALS AVAILABLE",
  "STYLE STARTS HERE"
];
const [currentText, setCurrentText] = useState(0);
    useEffect(() => {
    const interval = setInterval(() => {
        setCurrentText((prev) =>
        prev === texts.length - 1 ? 0 : prev + 1
        );
    }, 3000);
    return () => clearInterval(interval);
    }, []);

    return(
        <section className="hero container">
            <div className="hero-content">
                <h1>{texts[currentText]}</h1>
                <p>your feet deserve the best and we are her to help you with our shoes.</p>
                
                <div className="hero-btn">
                    <button>shop now</button>
                    <button className="secondary-btn">category</button>
                </div>
                <div className="shopping">
                <p>also available on</p>
                <div className="brand-icons">
                    <img src='/images/flipcart.jpg' alt="log"/>
                    <img src='/images/amazon.jpg' alt="log"/>
                </div>
            </div>

            </div>
            <div className="hero-image">
                 <img src='/images/hero.jpg' alt="log"/>
            </div>
            

        </section>
    );
}
export default HeroPage;