import styles from './video.module.css';
// import hooked_video from "../../../public/horse-riding.mp4"


const Video = () => {
  return (
    <div className={styles.videoContainer}>
      <video width="320" height="240" autoPlay loop muted src={"C:\Users\nabil\Desktop\Porfolio\nabil-ahmed\public\horse-riding.mp4"}></video>
    </div>
  )
}

export default Video
