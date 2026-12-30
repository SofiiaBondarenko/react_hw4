import style from "./Statistic.module.css"
export default function Statistics({ title, stats, }) {


    
    return (
        <>
            {title && <h2 className={style.title}>{title}</h2>}
            <ul className={style.list}>
                                {stats.map((item) => (
                                    <li className={style.item} key={item.id}>
                                        <span className={style.Label} >{item.label}</span>
                                        <span className={style.Percent}>{item.percentage}%</span>
                            </li>
                    ))
                }
        </ul>
            </>
    )
}