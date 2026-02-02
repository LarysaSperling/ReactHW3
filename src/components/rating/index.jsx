import { useState } from "react";
import styles from "./styles.module.css";

const Rating = () => {
 
  const [ratingValue, setRatingValue] = useState(0);

 
  const ratingList = [
    "https://www.clipartmax.com/png/middle/297-2970338_rating-2-out-of-5-gold-stars.png", 
    "https://www.clipartmax.com/png/middle/73-731815_stars-clipart-2-5-star-rating.png",  
    "https://www.clipartmax.com/png/middle/67-676956_out-of-3-out-of-5-star-rating.png",  
    "https://www.clipartmax.com/png/middle/67-676995_5-star-rating-png.png",              
  ];

  return (
    <div className={styles.container}>
      <img
        src={ratingList[ratingValue]}
        alt="rating"
        className={styles.image}
      />

      <div className={styles.buttons}>
        <button onClick={() => setRatingValue(0)}>Плохо</button>
        <button onClick={() => setRatingValue(1)}>Приемлемо</button>
        <button onClick={() => setRatingValue(2)}>Хорошо</button>
        <button onClick={() => setRatingValue(3)}>Отлично</button>
      </div>
    </div>
  );
};

export default Rating;






