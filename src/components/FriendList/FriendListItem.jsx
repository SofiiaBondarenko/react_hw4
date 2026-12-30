import styles from"./FriendListItem.module.css"
export default function FriendListItem({ avatar, name, isOnline }) {
    return (
            <li className={styles.item}>
                <span className={`${styles.status} ${
          isOnline ? styles.online : styles.offline
        }`}></span>
                <img className={styles.img} src={avatar} alt={name} />
                <p className={styles.name}>{name}</p>
            </li>
    )
}