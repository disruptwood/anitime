/* eslint-disable @next/next/no-img-element */
import styles from './index.module.css';
import sponsors from './sponsors/Group 2.png';

const Sponsors = () => (
  <div className={styles.root}>
    <img
      src={sponsors.src}
      width={sponsors.width}
      height={sponsors.height}
      alt="ANU, Nadav Foundation, UJA Federation New York, Тыквенный латте, Wild Kids, Mania, Koah Ha-Ole"
    />
  </div>
);

export default Sponsors;