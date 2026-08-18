import { useState } from "react";
import styles from "../landingpage/landingpage.module.css";
import gitlogo from "../../assets/gitlogo.png"
const Landingpage = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);

  const searchUser = async () => {
    if (!username.trim()) return;

    try {
      const response = await fetch(`https://api.github.com/users/${username.trim()}`);
      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      searchUser();
    }
  };

  const handleClear = () => {
    setUsername("");
    setUser(null);
  };

  return (
<div className={styles.all}> 
    <img src={gitlogo} alt="GitHub Logo" className={styles.gitlogo} />
    <h1 className={styles.logo}></h1>
       <div className={styles.container}>
      <div className={styles.header}>
        <h2>GitHub User Search</h2>
        <p>Search for any GitHub developer profile easily.</p>

        <div className={styles.searchWrapper}>
          <input
            type="search"
            value={username}
            placeholder="Search GitHub username..."
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={handleKeyDown}
            className={styles.searchInput}
          />
          <button onClick={searchUser} className={styles.searchBtn}>
            Search
          </button>

          {(username || user) && (
            <button onClick={handleClear} className={styles.clearBtn}>
              Clear
            </button>
          )}
        </div>
      </div>

      {user && user.login && (
        <div className={styles.userCard}>
          <div className={styles.imgWrapper}>
            <img src={user.avatar_url} alt={user.login} />
          </div>

          <div className={styles.userInfo}>
            <h3>{user.name || user.login}</h3>
            <p className={styles.userBio}>{user.bio || "No bio available"}</p>

            <a
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.profileBtn}
            >
              View GitHub Profile 
            </a>
          </div>
        </div>
      )}

      {user && !user.login && (
        <div className={styles.noResults}>
          <p>No user found matching "{username}"</p>
        </div>
      )}
    </div></div>
  );
};

export default Landingpage;



