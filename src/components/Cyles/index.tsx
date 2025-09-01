import styles from './styles.module.css';

export function Cyles() {
  return(   
      <div className={styles.cyles}>
      <span>Ciclos</span>
      <div className={styles.cyclesDot}>
        <span className={`${styles.cyleDot} ${styles.workTime}`}></span>
        <span className={`${styles.cyleDot} ${styles.shortBreakTime}`}></span>
        <span className={`${styles.cyleDot} ${styles.workTime}`}></span>
        <span className={`${styles.cyleDot} ${styles.shortBreakTime}`}></span>
        <span className={`${styles.cyleDot} ${styles.workTime}`}></span>
        <span className={`${styles.cyleDot} ${styles.shortBreakTime}`}></span>
        <span className={`${styles.cyleDot} ${styles.workTime}`}></span>
        <span className={`${styles.cyleDot} ${styles.longBreakTime}`}></span>
      </div>
      </div>
  )
}