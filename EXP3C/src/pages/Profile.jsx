import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FaIdCard, FaGraduationCap, FaPhone, FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import './Profile.css';
import profilePic from '../assets/profile.svg';

const Profile = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12
      }
    }
  };

  const imageVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20
      }
    }
  };

  const floatingAnimation = {
    y: [-10, 10, -10],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut"
    }
  };

  const [currentPic, setCurrentPic] = useState(() => {
    try {
      return localStorage.getItem('profileImage') || profilePic;
    } catch (e) {
      return profilePic;
    }
  });

  const fileRef = useRef(null);

  const handleFile = (e) => {
    const f = e.target.files && e.target.files[0];
    if (f) {
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        try {
          localStorage.setItem('profileImage', dataUrl);
        } catch (err) {
          // ignore storage errors
        }
        setCurrentPic(dataUrl);
      };
      reader.readAsDataURL(f);
    }
  };

  const triggerUpload = () => fileRef.current && fileRef.current.click();

  const resetPic = () => {
    try {
      localStorage.removeItem('profileImage');
    } catch (e) {}
    setCurrentPic(profilePic);
  };

  return (
    <div className="profile-page">
      <div className="animated-bg">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <motion.div
        className="profile-container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="profile-header" variants={itemVariants}>
          <motion.div
            className="profile-image-container"
            variants={imageVariants}
            animate={floatingAnimation}
          >
            <div className="profile-image">
                <img src={currentPic} alt="Rishu Raj" className="profile-img" />
              <div className="image-ring"></div>
              <div className="image-ring ring-2"></div>
            </div>

              <div className="profile-actions">
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  style={{ display: 'none' }}
                />
                <button type="button" className="upload-btn" onClick={triggerUpload}>Upload Photo</button>
                <button type="button" className="reset-btn" onClick={resetPic}>Reset</button>
              </div>
          </motion.div>

          <motion.h1 className="profile-name" variants={itemVariants}>
            Rishu Raj
          </motion.h1>

          <motion.p className="profile-tagline" variants={itemVariants}>
            Computer Science Student | Developer | Tech Enthusiast
          </motion.p>
        </motion.div>

        <motion.div className="profile-details" variants={containerVariants}>
          <motion.div className="detail-card" variants={itemVariants} whileHover={{ scale: 1.05, rotateY: 5 }}>
            <div className="card-icon">
              <FaIdCard />
            </div>
            <div className="card-content">
              <span className="card-label">University ID</span>
              <span className="card-value">23BAI70545</span>
            </div>
            <div className="card-glow"></div>
          </motion.div>

          <motion.div className="detail-card" variants={itemVariants} whileHover={{ scale: 1.05, rotateY: 5 }}>
            <div className="card-icon">
              <FaGraduationCap />
            </div>
            <div className="card-content">
              <span className="card-label">CGPA</span>
              <span className="card-value cgpa">7.64</span>
            </div>
            <div className="card-glow"></div>
          </motion.div>

          <motion.div className="detail-card" variants={itemVariants} whileHover={{ scale: 1.05, rotateY: 5 }}>
            <div className="card-icon">
              <FaPhone />
            </div>
            <div className="card-content">
              <span className="card-label">Phone</span>
              <span className="card-value">+91 7895648789</span>
            </div>
            <div className="card-glow"></div>
          </motion.div>

          <motion.div className="detail-card" variants={itemVariants} whileHover={{ scale: 1.05, rotateY: 5 }}>
            <div className="card-icon">
              <FaEnvelope />
            </div>
            <div className="card-content">
              <span className="card-label">Email</span>
              <span className="card-value">rishuraj03092005@gmail.com</span>
            </div>
            <div className="card-glow"></div>
          </motion.div>
        </motion.div>

        <motion.div className="social-links" variants={itemVariants}>
          <motion.a
            href="https://github.com/PERIL03"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.2, rotate: 360 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaGithub />
          </motion.a>
          <motion.a
            href="https://www.linkedin.com/in/rishu-raj-b3b711289/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.2, rotate: 360 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaLinkedin />
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Profile;
